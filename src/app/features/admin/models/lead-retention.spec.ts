import { Lead } from './lead.model';
import { LEAD_KEEP_DAYS, anonymisedFields, isDueForAnonymising } from './lead-retention';

describe('lead retention', () => {
  const now = new Date('2027-12-20T05:00:00Z');
  const day = 86_400;
  const secondsAgo = (days: number): number => Math.floor(now.getTime() / 1000) - days * day;
  const lead = (days: number, extra: Record<string, unknown> = {}): Lead =>
    new Lead('a', {
      name: 'Asha',
      phone: '9284276168',
      createdAt: { seconds: secondsAgo(days) },
      ...extra,
    });

  it('should be due when a lead is older than the time leads are kept, plus a day', () => {
    expect(isDueForAnonymising(lead(LEAD_KEEP_DAYS + 2), now)).toBe(true);
  });

  it('should wait a day past the rules’ limit when a lead is just over a year old', () => {
    expect(isDueForAnonymising(lead(LEAD_KEEP_DAYS + 0.5), now)).toBe(false);
  });

  it('should not be due when a lead is younger than a year', () => {
    expect(isDueForAnonymising(lead(30), now)).toBe(false);
  });

  it('should not be due when a lead is already anonymised', () => {
    expect(isDueForAnonymising(lead(800, { anonymisedAt: '2027-01-01T00:00:00.000Z' }), now)).toBe(
      false,
    );
  });

  it('should not be due when a lead can’t be dated', () => {
    expect(isDueForAnonymising(new Lead('a', { name: 'Old' }), now)).toBe(false);
  });

  it('should clear the four personal fields and note the time when anonymising', () => {
    const old = lead(400, {
      email: 'a@x.in',
      message: 'Hi',
      eventType: 'Corporate',
      status: 'won',
    });

    expect(anonymisedFields(old, now)).toEqual({
      ...old.fields,
      name: '',
      phone: '',
      email: '',
      message: '',
      anonymisedAt: now.toISOString(),
    });
  });
});
