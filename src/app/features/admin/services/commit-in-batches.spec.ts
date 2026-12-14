import { firstValueFrom, throwError } from 'rxjs';
import { DocumentWriteKind } from '@core/enums/document-write-kind.enum';
import { type DocumentWrite } from '@core/interfaces/i-document-store';
import { MemoryDocumentStore } from '../testing/memory-document-store';
import { COMMIT_LIMIT, commitInBatches } from './commit-in-batches';

describe('commitInBatches', () => {
  const deletes = (count: number): DocumentWrite[] =>
    Array.from({ length: count }, (_, index) => ({
      kind: DocumentWriteKind.Delete,
      path: `vitals/${String(index)}`,
    }));

  it('should commit nothing when there are no writes', async () => {
    const store = new MemoryDocumentStore();

    await firstValueFrom(commitInBatches(store, []));

    expect(store.commits).toEqual([]);
  });

  it('should split writes into commits of at most the limit when there are many', async () => {
    const store = new MemoryDocumentStore();

    await firstValueFrom(commitInBatches(store, deletes(COMMIT_LIMIT + 1)));

    expect(store.commits.map((commit) => commit.length)).toEqual([COMMIT_LIMIT, 1]);
  });

  it('should fail when a commit fails', async () => {
    const store = new MemoryDocumentStore();
    vi.spyOn(store, 'commit').mockReturnValue(throwError(() => new Error('denied')));

    await expect(firstValueFrom(commitInBatches(store, deletes(1)))).rejects.toThrow('denied');
  });
});
