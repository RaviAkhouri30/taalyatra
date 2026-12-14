import { Service, inject } from '@angular/core';
import { type Observable, catchError, map, of, switchMap } from 'rxjs';
import { DocumentWriteKind } from '@core/enums/document-write-kind.enum';
import { type DocumentWrite, IDocumentStore } from '@core/interfaces/i-document-store';
import { CLOCK } from '@core/tokens/clock.token';
import { SpeedReportModel, VITALS_COLLECTION, isExpired } from '../models/speed-report.model';
import { commitInBatches } from './commit-in-batches';

/** Reads the visitors' speed reports for the owner, and keeps the collection small (0012). */
@Service()
export class SpeedReportService {
  private readonly store = inject(IDocumentStore);
  private readonly clock = inject(CLOCK);

  /** @returns The report over the last 30 days, once reports older than that are removed. */
  public load(): Observable<SpeedReportModel> {
    const now = this.clock.now();
    return this.store.readAll(VITALS_COLLECTION).pipe(
      switchMap((stored) => {
        const entries = [...stored];
        const old = entries.filter(([, report]) => isExpired(report, now));
        const kept = entries.filter(([, report]) => !isExpired(report, now));
        // switchMap: one read, then its cleanup. The answer doesn't depend on the cleanup working.
        return this.remove(old.map(([id]) => id)).pipe(
          map(() => new SpeedReportModel(kept.map(([, report]) => report))),
        );
      }),
    );
  }

  private remove(ids: readonly string[]): Observable<unknown> {
    const writes = ids.map((id): DocumentWrite => ({
      kind: DocumentWriteKind.Delete,
      path: `${VITALS_COLLECTION}/${id}`,
    }));
    // The report doesn't depend on the cleanup working: a failed one is tried again next time.
    return commitInBatches(this.store, writes).pipe(catchError(() => of(undefined)));
  }
}
