import { TestBed } from '@angular/core/testing';
import { firstValueFrom, throwError } from 'rxjs';
import { type DocumentFields, IDocumentStore } from '@core/interfaces/i-document-store';
import { LoggerService } from '@core/services/logger.service';
import { CLOCK } from '@core/tokens/clock.token';
import { ANONYMISED_TITLE, LeadStatus } from '../models/lead.model';
import { MemoryDocumentStore } from '../testing/memory-document-store';
import { LeadsService } from './leads.service';

describe('LeadsService', () => {
  const now = new Date('2026-11-18T05:00:00Z');

  /** Seconds since 1970, `days` before `now`. */
  const daysAgo = (days: number): number => Math.floor(now.getTime() / 1000) - days * 86_400;
  const asha: DocumentFields = { name: 'Asha', phone: '1', createdAt: { seconds: daysAgo(2) } };
  const recent: DocumentFields = { name: 'Asha', phone: '1', createdAt: { seconds: daysAgo(10) } };
  const old: DocumentFields = {
    name: 'Meera',
    phone: '2',
    email: 'm@x.in',
    message: 'Birthday',
    eventType: 'Family',
    createdAt: { seconds: daysAgo(400) },
  };

  function setUp(
    seed: Readonly<Record<string, DocumentFields>> = {
      'proposals/a': asha,
      'proposals/b': { name: 'Ravi', createdAt: { seconds: daysAgo(3) } },
    },
  ) {
    const store = new MemoryDocumentStore(seed);
    const logger = { error: vi.fn() };
    TestBed.configureTestingModule({
      providers: [
        { provide: IDocumentStore, useValue: store },
        { provide: CLOCK, useValue: { now: () => now } },
        { provide: LoggerService, useValue: logger },
      ],
    });
    return { service: TestBed.inject(LeadsService), store, logger };
  }

  it('should read every lead, newest first', async () => {
    const { service } = setUp();

    const leads = await firstValueFrom(service.leads());

    expect(leads.map((lead) => lead.name)).toEqual(['Asha', 'Ravi']);
  });

  it('should save a status with its time and signer, keeping the rest exactly as read', async () => {
    const { service, store } = setUp();
    const [lead] = await firstValueFrom(service.leads());
    const changed = vi.fn();
    service.changed$.subscribe(changed);

    const saved = await firstValueFrom(service.setStatus(lead!, LeadStatus.Contacted, 'me@x.in'));

    expect(store.documents.get('proposals/a')).toEqual({
      ...asha,
      status: 'contacted',
      statusAt: now.toISOString(),
      statusBy: 'me@x.in',
    });
    expect(saved.status).toBe(LeadStatus.Contacted);
    expect(changed).toHaveBeenCalledTimes(1);
  });

  it('should remove a lead for good', async () => {
    const { service, store } = setUp();
    const [lead] = await firstValueFrom(service.leads());
    const changed = vi.fn();
    service.changed$.subscribe(changed);

    await firstValueFrom(service.remove(lead!), { defaultValue: undefined });

    expect(store.documents.has('proposals/a')).toBe(false);
    expect(changed).toHaveBeenCalledTimes(1);
  });

  describe('retention (0032)', () => {
    it('should clear the details of a lead older than a year when the leads are read', async () => {
      const { service, store } = setUp({ 'proposals/new': recent, 'proposals/old': old });

      const leads = await firstValueFrom(service.leads());

      expect(store.documents.get('proposals/old')).toEqual({
        ...old,
        name: '',
        phone: '',
        email: '',
        message: '',
        anonymisedAt: now.toISOString(),
      });
      expect(store.documents.get('proposals/new')).toEqual(recent);
      expect(leads.map((lead) => lead.title)).toEqual(['Asha', ANONYMISED_TITLE]);
      expect(leads[1]?.eventType).toBe('Family');
    });

    it('should write nothing when no lead is old enough', async () => {
      const { service, store } = setUp({ 'proposals/new': recent });

      await firstValueFrom(service.leads());

      expect(store.commits).toEqual([]);
    });

    it('should show the leads as read and log when the clean-up fails', async () => {
      const { service, store, logger } = setUp({ 'proposals/old': old });
      vi.spyOn(store, 'commit').mockReturnValue(throwError(() => new Error('denied')));

      const leads = await firstValueFrom(service.leads());

      expect(leads[0]?.name).toBe('Meera');
      expect(logger.error).toHaveBeenCalledWith(
        'Old leads could not be anonymised',
        expect.any(Error),
      );
    });
  });
});
