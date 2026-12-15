import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';
import { Queue } from 'bullmq';
import { Queue as LegacyQueue } from 'bullmq-v5';
import { STATUSES } from '../../src/constants/statuses';
import { connection, destroyQueue, EXPECTED_MAJOR, isV6, uniqueName } from './helpers';

/**
 * BullMQ v5 pauses a queue by renaming its `wait` list to `paused`, and keeps adding to `paused`
 * until it resumes. v6 has no paused state and never reads that list when it counts or lists
 * jobs, so a queue paused by a v5 app looked empty on a v6 board until something resumed it.
 *
 * The layout is written by a real v5 queue (`bullmq-v5` is imported directly, so the project's
 * `moduleNameMapper` does not redirect it) and read back through a v6 queue on the same name.
 */
const LEGACY_JOBS = 4;

if (!isV6()) {
  describe.skip(`Legacy paused list (skipped: bullmq@${EXPECTED_MAJOR} still has a paused state)`, () => {
    it('needs bullmq@6', () => undefined);
  });
} else {
  describe(`Legacy paused list on bullmq@${EXPECTED_MAJOR}`, () => {
    let legacy: LegacyQueue;
    let queue: Queue;
    let adapter: BullMQAdapter;
    let legacyIds: string[];

    beforeEach(async () => {
      const name = uniqueName('legacy-paused');

      legacy = new LegacyQueue(name, { connection });
      await legacy.waitUntilReady();
      await legacy.pause();
      const added = await legacy.addBulk(
        Array.from({ length: LEGACY_JOBS }, (_, n) => ({ name: 'legacy', data: { n } }))
      );
      legacyIds = added.map((job) => job.id!);

      queue = new Queue(name, { connection });
      await queue.waitUntilReady();
      adapter = new BullMQAdapter(queue);
    });

    afterEach(async () => {
      await destroyQueue(queue);
      await legacy?.close();
    });

    async function pageThroughWaiting(pageSize: number): Promise<string[][]> {
      const waiting = (await adapter.getJobCounts())[STATUSES.waiting] ?? 0;
      const pages: string[][] = [];

      for (let start = 0; start < waiting; start += pageSize) {
        const jobs = await adapter.getJobs([STATUSES.waiting], start, start + pageSize - 1);
        pages.push(jobs.map((job) => job.id!));
      }

      return pages;
    }

    it('starts from the layout v5 leaves behind', async () => {
      const client = await legacy.client;

      expect(await client.llen(legacy.toKey('paused'))).toBe(LEGACY_JOBS);
      expect(await client.llen(legacy.toKey('wait'))).toBe(0);
      expect(await adapter.isPaused()).toBe(true);
    });

    it('counts the legacy paused jobs as waiting', async () => {
      const counts = await adapter.getJobCounts();

      expect(counts[STATUSES.waiting]).toBe(LEGACY_JOBS);
    });

    it('lists the legacy paused jobs as waiting', async () => {
      const jobs = await adapter.getJobs([STATUSES.waiting], 0, 9);

      expect(jobs.map((job) => job.id).sort()).toEqual([...legacyIds].sort());
    });

    it('pages through the wait list and then the legacy paused list, newest first', async () => {
      const added = await queue.addBulk(
        Array.from({ length: 3 }, (_, n) => ({ name: 'current', data: { n } }))
      );
      const oldestFirst = [...legacyIds, ...added.map((job) => job.id!)];

      expect((await adapter.getJobCounts())[STATUSES.waiting]).toBe(oldestFirst.length);

      const pages = await pageThroughWaiting(2);

      expect(pages.map((page) => page.length)).toEqual([2, 2, 2, 1]);
      expect(pages.flat()).toEqual([...oldestFirst].reverse());
    });

    it('includes the legacy paused jobs in the latest view', async () => {
      const jobs = await adapter.getJobs(adapter.getJobStatuses(), 0, 9);

      expect(jobs.map((job) => job.id)).toEqual(expect.arrayContaining(legacyIds));
    });

    it('does not count a job twice once v6 resumes the queue', async () => {
      await adapter.resume();

      const client = await legacy.client;
      expect(await client.llen(legacy.toKey('paused'))).toBe(0);
      expect((await adapter.getJobCounts())[STATUSES.waiting]).toBe(LEGACY_JOBS);
    });
  });
}
