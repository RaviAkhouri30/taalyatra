import { type Observable, concatMap, from, last, map, of } from 'rxjs';
import { type DocumentWrite, type IDocumentStore } from '@core/interfaces/i-document-store';

/** Firestore takes at most this many writes in one commit. */
export const COMMIT_LIMIT = 500;

/**
 * Commits many writes as a few commits Firestore accepts, one after another (the speed reports'
 * cleanup, 0012, and the leads', 0032).
 * @param store Where to write.
 * @param writes The writes, in order.
 * @returns Completes after the last commit; errors with the first commit that fails.
 */
export function commitInBatches(
  store: IDocumentStore,
  writes: readonly DocumentWrite[],
): Observable<void> {
  if (writes.length === 0) {
    return of(undefined);
  }
  const commits = Array.from({ length: Math.ceil(writes.length / COMMIT_LIMIT) }, (_, index) =>
    writes.slice(index * COMMIT_LIMIT, (index + 1) * COMMIT_LIMIT),
  );
  return from(commits).pipe(
    // concatMap: one commit at a time, in order, so a failure stops the ones after it.
    concatMap((commit) => store.commit(commit)),
    last(),
    map(() => undefined),
  );
}
