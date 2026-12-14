import { Service, inject } from '@angular/core';
import { type Observable, Subject, catchError, map, of, switchMap, tap } from 'rxjs';
import { DocumentWriteKind } from '@core/enums/document-write-kind.enum';
import { type DocumentWrite, IDocumentStore } from '@core/interfaces/i-document-store';
import { LoggerService } from '@core/services/logger.service';
import { CLOCK } from '@core/tokens/clock.token';
import { anonymisedFields, isDueForAnonymising } from '../models/lead-retention';
import { LEADS_COLLECTION, Lead, type LeadStatus, newestFirst } from '../models/lead.model';
import { commitInBatches } from './commit-in-batches';

/**
 * The proposals visitors sent, for the Leads page (0018 V12): read, a status changed, or one
 * removed for good. Reading them also clears the personal details of leads older than 12 months
 * (0032), as the privacy policy promises. Nothing else about a lead can change (`firestore.rules`).
 */
@Service()
export class LeadsService {
  /** Emits after a lead changed or was removed, so counts elsewhere (menu, dashboard) update. */
  public readonly changed$: Observable<void>;

  private readonly changes = new Subject<void>();
  private readonly store = inject(IDocumentStore);
  private readonly clock = inject(CLOCK);
  private readonly logger = inject(LoggerService);

  public constructor() {
    // Assigned here because it reads `changes`, a private field declared after the public one.
    this.changed$ = this.changes.asObservable();
  }

  /** @returns Every lead, newest first, those older than 12 months without their personal details. */
  public leads(): Observable<Lead[]> {
    const now = this.clock.now();
    return this.store.readAll(LEADS_COLLECTION).pipe(
      map((stored) => [...stored].map(([id, fields]) => new Lead(id, fields))),
      // switchMap: one read, then its clean-up; the leads show whether or not the clean-up worked.
      switchMap((leads) => this.anonymiseDue(leads, now)),
      map(newestFirst),
    );
  }

  /**
   * @param lead The lead.
   * @param status Its new status.
   * @param by The changer's email, which the rules require to be the signed-in account's (0022).
   * @returns The lead as stored now.
   */
  public setStatus(lead: Lead, status: LeadStatus, by: string): Observable<Lead> {
    // The whole document, exactly as read, plus the status: the rules accept a change to the
    // status, its time and its signer only, so nothing the visitor sent can be altered from here.
    const fields = {
      ...lead.fields,
      status,
      statusAt: this.clock.now().toISOString(),
      statusBy: by,
    };
    return this.store
      .commit([{ kind: DocumentWriteKind.Set, path: `${LEADS_COLLECTION}/${lead.id}`, fields }])
      .pipe(
        map(() => new Lead(lead.id, fields)),
        tap(() => {
          this.changes.next();
        }),
      );
  }

  /**
   * Removes a lead for good, e.g. for a customer who asks to be forgotten (0018 decision 7).
   * @param lead The lead.
   * @returns Completes once it's gone.
   */
  public remove(lead: Lead): Observable<void> {
    return this.store
      .commit([{ kind: DocumentWriteKind.Delete, path: `${LEADS_COLLECTION}/${lead.id}` }])
      .pipe(
        tap(() => {
          this.changes.next();
        }),
      );
  }

  /**
   * Clears the personal details of the leads past the time they're kept, as one or more commits.
   * @param leads Every lead, as read.
   * @param now The current time.
   * @returns The leads, the cleared ones as stored now; all as read when the clean-up fails.
   */
  private anonymiseDue(leads: readonly Lead[], now: Date): Observable<Lead[]> {
    const cleared = new Map(
      leads
        .filter((lead) => isDueForAnonymising(lead, now))
        .map((lead) => [lead.id, new Lead(lead.id, anonymisedFields(lead, now))] as const),
    );
    if (cleared.size === 0) {
      return of([...leads]);
    }
    const writes = [...cleared.values()].map((lead): DocumentWrite => ({
      kind: DocumentWriteKind.Set,
      path: `${LEADS_COLLECTION}/${lead.id}`,
      fields: lead.fields,
    }));
    return commitInBatches(this.store, writes).pipe(
      map(() => leads.map((lead) => cleared.get(lead.id) ?? lead)),
      // A failed clean-up must not hide the leads: it is tried again the next time they're read.
      catchError((error: unknown) => {
        this.logger.error('Old leads could not be anonymised', error);
        return of([...leads]);
      }),
    );
  }
}
