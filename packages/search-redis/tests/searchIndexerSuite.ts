import { FlowProducer, Job, Queue, QueueEvents, Worker } from 'bullmq';
import IORedis from 'ioredis';
import * as backfillModule from '../src/backfill';
import { readStatus } from '../src/diagnostics';
import { FieldDefinition } from '../src/fields';
import { RedisSearchIndex } from '../src/RedisSearchIndex';
import { IndexerErrorContext, SearchIndexer, SearchIndexerOptions } from '../src/SearchIndexer';
import { compareStreamIds } from '../src/streamId';
import { connection } from './connection';
import { startProxy } from './proxy';
import { sleep, until } from './until';

const FIELDS = { name: 'name', tenant: 'data.tenant' };

export function searchIndexerSuite(): void {
  describe('SearchIndexer', () => {
    let redis: IORedis;
    let queue: Queue;
    let index: RedisSearchIndex;
    let prefix: string;
    let queueName: string;
    let closables: { close(): Promise<unknown> }[];
    let indexers: SearchIndexer[];

    beforeAll(async () => {
      redis = new IORedis({ ...connection, maxRetriesPerRequest: null });
    });

    afterAll(async () => {
      await redis.quit();
    });

    beforeEach(async () => {
      const suffix = Math.random().toString(36).slice(2, 10);
      prefix = `indexer-test-${suffix}`;
      queueName = `indexer-queue-${suffix}`;
      queue = new Queue(queueName, { connection });
      await queue.waitUntilReady();
      index = new RedisSearchIndex({ connection: redis, queue, fields: FIELDS, prefix });
      closables = [];
      indexers = [];
    });

    afterEach(async () => {
      jest.restoreAllMocks();
      await Promise.all(indexers.map((indexer) => indexer.stop()));
      await Promise.all(closables.map((closable) => closable.close()));
      await queue.obliterate({ force: true });
      await queue.close();
      const keys = await redis.keys(`${prefix}*`);
      if (keys.length > 0) await redis.del(...keys);
    });

    const makeIndexer = (target = index, options: Partial<SearchIndexerOptions> = {}) => {
      const indexer = new SearchIndexer(target, { connection, backfillOnStart: false, ...options });
      indexers.push(indexer);
      return indexer;
    };

    const find = async (field: string, value: string, target = index) => {
      const ids: string[] = [];
      let cursor: string | undefined;
      do {
        const result = await target.page(field, value, cursor, 100);
        ids.push(...result.jobIds);
        cursor = result.cursor;
      } while (cursor);
      return ids;
    };

    const allKnown = async (ids: string[]) => (await index.known(ids)).every(Boolean);

    it('indexes jobs from a producer it does not know', async () => {
      const indexer = makeIndexer();
      await indexer.start();

      const producer = new Queue(queueName, { connection });
      closables.push(producer);
      await producer.waitUntilReady();
      const jobs = await producer.addBulk(
        Array.from({ length: 20 }, (_, i) => ({ name: 'send', data: { tenant: `t${i % 2}` } }))
      );

      const t0 = jobs.filter((_, i) => i % 2 === 0).map((job) => job.id as string);
      await until(async () => (await find('tenant', 't0')).length === t0.length);
      expect((await find('tenant', 't0')).sort()).toEqual([...t0].sort());
      expect(await find('name', 'send')).toHaveLength(20);
    });

    it('indexes a job added right after start resolves', async () => {
      const indexer = makeIndexer();
      await indexer.start();
      const job = await queue.add('first', { tenant: 'early' });

      await until(async () => (await find('tenant', 'early')).length === 1, 2000);
      expect(await find('tenant', 'early')).toEqual([job.id]);
    });

    it('indexes flow children, scheduler iterations and delayed jobs', async () => {
      const indexer = makeIndexer();
      await indexer.start();

      const flows = new FlowProducer({ connection });
      closables.push(flows);
      await flows.waitUntilReady();
      const flow = await flows.add({
        name: 'parent',
        queueName,
        data: { tenant: 'flow' },
        children: [
          { name: 'child', queueName, data: { tenant: 'flow' } },
          { name: 'child', queueName, data: { tenant: 'flow' } },
        ],
      });
      const flowIds = [flow.job.id, ...(flow.children ?? []).map((child) => child.job.id)];

      const delayed = await queue.add('later', { tenant: 'delayed' }, { delay: 60000 });

      const worker = new Worker(queueName, async () => undefined, { connection });
      closables.push(worker);
      await worker.waitUntilReady();
      await queue.upsertJobScheduler('every', { every: 100 }, { name: 'tick', data: {} });

      await until(async () => (await find('tenant', 'flow')).length === 3);
      expect((await find('tenant', 'flow')).sort()).toEqual([...flowIds].sort());
      await until(async () => (await find('tenant', 'delayed')).length === 1);
      expect(await find('tenant', 'delayed')).toEqual([delayed.id]);
      await until(async () => (await find('name', 'tick')).length >= 3);
      await queue.removeJobScheduler('every');
    });

    it('removes on job.remove()', async () => {
      const indexer = makeIndexer();
      await indexer.start();
      const keep = await queue.add('keep', { tenant: 'r' });
      const drop = await queue.add('drop', { tenant: 'r' });
      await until(async () => (await find('tenant', 'r')).length === 2);

      const removed: string[] = [];
      indexer.on('removed', (ids: string[]) => removed.push(...ids));
      await drop.remove();

      await until(async () => (await find('tenant', 'r')).length === 1);
      expect(await find('tenant', 'r')).toEqual([keep.id]);
      expect(await find('name', 'drop')).toEqual([]);
      expect(removed).toContain(drop.id);
    });

    it('reindexes a custom id that was removed on complete and added again', async () => {
      const indexer = makeIndexer(index, { sweepEvery: false });
      await indexer.start();
      const worker = new Worker(queueName, async () => undefined, { connection });
      closables.push(worker);
      await worker.waitUntilReady();

      await queue.add('order', { tenant: 'old' }, { jobId: 'order-1', removeOnComplete: true });
      await until(async () => !(await queue.getJob('order-1')));
      await worker.close();

      await queue.add('order', { tenant: 'new' }, { jobId: 'order-1' });

      await until(async () => (await find('tenant', 'new')).length === 1);
      expect(await find('tenant', 'new')).toEqual(['order-1']);
      expect(await find('tenant', 'old')).toEqual([]);
    });

    it('drops jobs that removeOnComplete and removeOnFail delete with their last event', async () => {
      const indexer = makeIndexer(index, { sweepEvery: false });
      await indexer.start();
      const jobs = await queue.addBulk([
        ...Array.from({ length: 10 }, () => ({
          name: 'ok',
          data: { tenant: 'gone' },
          opts: { removeOnComplete: true },
        })),
        { name: 'bad', data: { tenant: 'gone' }, opts: { removeOnFail: true } },
        { name: 'kept', data: { tenant: 'gone' } },
      ]);
      await until(async () => (await find('tenant', 'gone')).length === 12);

      const worker = new Worker(
        queueName,
        async (job) => {
          if (job.name === 'bad') throw new Error('boom');
        },
        { connection }
      );
      closables.push(worker);
      await until(async () => (await queue.getJobCounts('completed')).completed === 1);

      await until(async () => (await find('tenant', 'gone')).length === 1);
      expect(await find('tenant', 'gone')).toEqual([jobs[11].id]);
    });

    describe('fields written after a job is added', () => {
      const outcome = (fields: Record<string, FieldDefinition>) =>
        new RedisSearchIndex({ connection: redis, queue, fields, prefix: `${prefix}-outcome` });

      it('indexes the return value once the job completes', async () => {
        const target = outcome({
          status: 'returnvalue.status',
          order: (job) => job.returnvalue?.order,
        });
        await makeIndexer(target, { sweepEvery: false }).start();
        const job = await queue.add('pay', {});
        await until(async () => (await target.known([job.id as string]))[0]);

        const worker = new Worker(queueName, async () => ({ status: 'paid', order: 'o-1' }), {
          connection,
        });
        closables.push(worker);

        await until(async () => (await find('status', 'paid', target)).length === 1);
        expect(await find('status', 'paid', target)).toEqual([job.id]);
        expect(await find('order', 'o-1', target)).toEqual([job.id]);
      });

      it('follows the failed reason through a retry, a final failure and a manual retry', async () => {
        const target = outcome({ reason: 'failedReason' });
        await makeIndexer(target, { sweepEvery: false }).start();
        const worker = new Worker(
          queueName,
          async (job) => {
            throw new Error(`boom-${job.attemptsMade}`);
          },
          { connection }
        );
        closables.push(worker);
        const job = await queue.add('bad', {}, { attempts: 2, backoff: 4000 });

        await until(async () => (await find('reason', 'boom-0', target)).length === 1);
        await until(async () => (await find('reason', 'boom-1', target)).length === 1);
        expect(await find('reason', 'boom-0', target)).toEqual([]);

        await worker.close();
        await ((await queue.getJob(job.id as string)) as Job).retry();
        await until(async () => (await find('reason', 'boom-1', target)).length === 0);
      });

      it('drops a job that its last event deleted', async () => {
        const target = outcome({ tenant: 'data.tenant', status: 'returnvalue.status' });
        await makeIndexer(target, { sweepEvery: false }).start();
        const job = await queue.add('gone', { tenant: 'a' }, { removeOnComplete: true });
        await until(async () => (await find('tenant', 'a', target)).length === 1);

        const worker = new Worker(
          queueName,
          async () => {
            await sleep(500);
            return { status: 'done' };
          },
          { connection }
        );
        closables.push(worker);

        await until(async () => (await find('tenant', 'a', target)).length === 0);
        expect(await target.known([job.id as string])).toEqual([false]);
      });

      it('does not read a job again when its fields are fixed at add time', async () => {
        const target = outcome({ tenant: 'data.tenant', name: 'name' });
        await makeIndexer(target, { sweepEvery: false }).start();
        const job = await queue.add('once', { tenant: 'a' });
        await until(async () => (await find('tenant', 'a', target)).length === 1);
        const getJob = jest.spyOn(queue, 'getJob');

        const worker = new Worker(queueName, async () => 'ok', { connection });
        closables.push(worker);
        await until(async () => (await queue.getJobCounts('completed')).completed === 1);
        const events = await redis.xrevrange(queue.toKey('events'), '+', '-');
        const [completedId] = events.find(([, entry]) => entry.includes('completed')) as [
          string,
          string[],
        ];
        await until(async () => {
          const checkpoint = await redis.get(target.keys.checkpoint);
          return checkpoint !== null && compareStreamIds(checkpoint, completedId) >= 0;
        });

        expect(getJob).not.toHaveBeenCalledWith(job.id);
      });
    });

    it('rebuilds an index whose keys were wiped while it runs', async () => {
      const indexer = makeIndexer(index, { sweepEvery: false });
      await indexer.start();
      const jobs = await queue.addBulk(
        Array.from({ length: 10 }, () => ({ name: 'j', data: { tenant: 'wiped' } }))
      );
      await until(async () => (await find('tenant', 'wiped')).length === 10);

      await redis.del(...(await redis.keys(`${prefix}*`)));

      await until(async () => (await find('tenant', 'wiped')).length === 10, 15000);
      expect((await find('tenant', 'wiped')).sort()).toEqual(jobs.map((job) => job.id).sort());
      await until(async () => (await readStatus(index)).health === 'ok');
    }, 30000);

    it('keeps a pending remove when a check for the same id follows it', async () => {
      const indexer = makeIndexer(index, { sweepEvery: false });
      await indexer.start();
      const job = await queue.add('gone', { tenant: 'stale' });
      await until(async () => (await find('tenant', 'stale')).length === 1);
      await redis.del(`${queue.qualifiedName}:${job.id}`);

      const internals = indexer as unknown as {
        generation: number;
        push(generation: number, jobId: string, operation: string, eventId: string): void;
      };
      const now = Date.now() + 60000;
      internals.push(internals.generation, job.id as string, 'remove', `${now}-0`);
      internals.push(internals.generation, job.id as string, 'check', `${now}-1`);

      await until(async () => (await find('tenant', 'stale')).length === 0);
      expect(await index.known([job.id as string])).toEqual([false]);
    });

    it('reports a throwing indexed listener and keeps indexing', async () => {
      const unhandled: unknown[] = [];
      const onUnhandled = (reason: unknown) => unhandled.push(reason);
      process.on('unhandledRejection', onUnhandled);
      const errors: Error[] = [];
      const indexer = makeIndexer(index, { onError: (error) => errors.push(error) });
      indexer.on('indexed', () => {
        throw new Error('listener broke');
      });
      await indexer.start();

      try {
        await queue.add('first', { tenant: 'l1' });
        await until(async () => errors.length > 0);
        const second = await queue.add('second', { tenant: 'l2' });
        await until(async () => (await find('tenant', 'l2')).length === 1);
        expect(await find('tenant', 'l2')).toEqual([second.id]);
        await indexer.stop();
        await sleep(50);
      } finally {
        process.off('unhandledRejection', onUnhandled);
      }

      expect(errors[0].message).toBe('listener broke');
      expect(unhandled).toEqual([]);
    });

    it('resumes from the checkpoint', async () => {
      const indexer = makeIndexer();
      await indexer.start();
      await queue.add('first', { tenant: 'before' });
      await until(async () => (await find('tenant', 'before')).length === 1);
      await until(async () => (await redis.get(index.keys.checkpoint)) !== null);
      await indexer.stop();
      const before = (await redis.get(index.keys.checkpoint)) as string;

      const jobs = await queue.addBulk(
        Array.from({ length: 30 }, () => ({ name: 'later', data: { tenant: 'resumed' } }))
      );

      const resumed = makeIndexer();
      await resumed.start();
      await until(async () => (await find('tenant', 'resumed')).length === 30);
      expect((await find('tenant', 'resumed')).sort()).toEqual(
        jobs.map((job) => job.id as string).sort()
      );
      const after = (await redis.get(index.keys.checkpoint)) as string;
      expect(compareStreamIds(after, before)).toBeGreaterThan(0);
    });

    it('never moves the checkpoint backwards and loses nothing across stop and start mid-burst', async () => {
      const ids: string[] = [];
      let producing = true;
      const producer = (async () => {
        while (producing) {
          const job = await queue.add('burst', { tenant: 'burst' });
          ids.push(job.id as string);
        }
      })();

      const checkpoints: string[] = [];
      let sampling = true;
      const sampler = (async () => {
        while (sampling) {
          const checkpoint = await redis.get(index.keys.checkpoint);
          if (checkpoint) checkpoints.push(checkpoint);
          await sleep(5);
        }
      })();

      for (let round = 0; round < 5; round++) {
        const indexer = makeIndexer();
        await indexer.start();
        const target = ids.length + 20;
        await until(() => ids.length >= target);
        await indexer.stop();
      }

      producing = false;
      await producer;

      const final = makeIndexer();
      await final.start();
      await until(() => allKnown(ids), 20000);
      sampling = false;
      await sampler;

      expect(await allKnown(ids)).toBe(true);
      expect(checkpoints.length).toBeGreaterThan(0);
      for (let i = 1; i < checkpoints.length; i++) {
        expect(compareStreamIds(checkpoints[i], checkpoints[i - 1])).toBeGreaterThanOrEqual(0);
      }
    });

    it('two indexers produce the same index as one', async () => {
      const single = new RedisSearchIndex({
        connection: redis,
        queue,
        fields: FIELDS,
        prefix: `${prefix}-single`,
      });
      const twin = new RedisSearchIndex({ connection: redis, queue, fields: FIELDS, prefix });
      await Promise.all([makeIndexer(index).start(), makeIndexer(twin).start()]);
      await makeIndexer(single).start();

      const jobs = await queue.addBulk(
        Array.from({ length: 50 }, (_, i) => ({ name: 'pair', data: { tenant: `p${i % 3}` } }))
      );
      await Promise.all(jobs.slice(0, 5).map((job) => job.remove()));
      const survivors = jobs.slice(5).map((job) => job.id as string);

      const settled = async (target: RedisSearchIndex) => {
        const members = await redis.zrange(target.keys.all, 0, '-1');
        return members.length === survivors.length && survivors.every((id) => members.includes(id));
      };
      await until(() => settled(index));
      await until(() => settled(single));

      expect(await redis.zrange(index.keys.all, 0, '-1', 'WITHSCORES')).toEqual(
        await redis.zrange(single.keys.all, 0, '-1', 'WITHSCORES')
      );
      expect(await redis.zrange(index.keys.value('tenant', 'p1'), 0, '-1', 'WITHSCORES')).toEqual(
        await redis.zrange(single.keys.value('tenant', 'p1'), 0, '-1', 'WITHSCORES')
      );
    });

    it('keeps a failing job for later', async () => {
      const original = index.indexJobs.bind(index);
      const spy = jest.spyOn(index, 'indexJobs').mockImplementation(async (jobs: Job[]) => {
        if (jobs.some((job) => job.name === 'poison')) throw new Error('poisoned');
        return original(jobs);
      });
      const errors: { error: Error; jobIds?: string[] }[] = [];
      const indexer = makeIndexer(index, {
        onError: (error, context) => errors.push({ error, jobIds: context.jobIds }),
      });
      await indexer.start();

      await queue.add('good', { tenant: 'g1' });
      await until(async () => (await find('tenant', 'g1')).length === 1);
      const poison = await queue.add('poison', { tenant: 'bad' });

      await until(async () => (await redis.sismember(index.keys.retry, poison.id as string)) === 1);
      expect(errors.flatMap((entry) => entry.jobIds ?? [])).toContain(poison.id);
      const afterPoison = (await redis.get(index.keys.checkpoint)) as string;
      const poisonEvent = await redis.xrange(queue.keys.events, '-', '+');
      const addedId = poisonEvent.find(
        ([, fields]) => fields.includes('added') && fields.includes(poison.id as string)
      )?.[0] as string;
      expect(compareStreamIds(afterPoison, addedId)).toBeGreaterThanOrEqual(0);

      const good = await queue.add('good', { tenant: 'g2' });
      await until(async () => (await find('tenant', 'g2')).length === 1);
      expect(await find('tenant', 'g2')).toEqual([good.id]);
      expect(await find('tenant', 'bad')).toEqual([]);

      await indexer.stop();
      spy.mockRestore();

      const restarted = makeIndexer();
      await restarted.start();
      await until(async () => (await find('tenant', 'bad')).length === 1);
      expect(await find('tenant', 'bad')).toEqual([poison.id]);
      expect(await redis.scard(index.keys.retry)).toBe(0);
    });

    it('handles one burst in stream order', async () => {
      const indexer = makeIndexer();
      await indexer.start();
      await queue.add('seed', { tenant: 'seed' });
      await until(async () => (await find('tenant', 'seed')).length === 1);
      await until(async () => (await redis.get(index.keys.checkpoint)) !== null);
      await indexer.stop();
      const before = (await redis.get(index.keys.checkpoint)) as string;

      const gone = await queue.add('gone', { tenant: 'burst' });
      await gone.remove();
      const back = await queue.add('back', { tenant: 'burst' }, { jobId: 'same-id' });
      await back.remove();
      await queue.add('back', { tenant: 'burst' }, { jobId: 'same-id' });

      const writes = jest.spyOn(index, 'indexJobs');
      const resumed = makeIndexer();
      await resumed.start();
      await until(
        async () => compareStreamIds((await redis.get(index.keys.checkpoint)) as string, before) > 0
      );
      expect(await find('tenant', 'burst')).toEqual(['same-id']);
      expect(await find('name', 'gone')).toEqual([]);
      expect(writes).toHaveBeenCalledTimes(1);
    });
    const poisonIndexJobs = () => {
      const original = index.indexJobs.bind(index);
      return jest.spyOn(index, 'indexJobs').mockImplementation(async (jobs: Job[]) => {
        if (jobs.some((job) => job.name === 'poison')) throw new Error('poisoned');
        return original(jobs);
      });
    };

    it('cleans up after a failed start and can start again', async () => {
      const original = redis.hset.bind(redis) as (...args: unknown[]) => Promise<number>;
      let failed = false;
      jest.spyOn(redis, 'hset').mockImplementation(((...args: unknown[]) => {
        if (!failed && args[1] === 'startedAt') {
          failed = true;
          return Promise.reject(new Error('hset down'));
        }
        return original(...args);
      }) as never);
      const indexer = makeIndexer();
      await expect(indexer.start()).rejects.toThrow('hset down');
      expect(await redis.exists(index.keys.heartbeat)).toBe(0);

      await indexer.start();
      expect(await redis.exists(index.keys.heartbeat)).toBe(1);
      const job = await queue.add('after', { tenant: 'restarted' });
      await until(async () => (await find('tenant', 'restarted')).length === 1);
      expect(await find('tenant', 'restarted')).toEqual([job.id]);
    });

    it('opens one feed for concurrent starts', async () => {
      const indexer = makeIndexer();
      const indexed: string[] = [];
      indexer.on('indexed', (ids: string[]) => indexed.push(...ids));
      const opened = jest.spyOn(QueueEvents.prototype, 'waitUntilReady');
      await Promise.all([indexer.start(), indexer.start()]);
      expect(opened).toHaveBeenCalledTimes(1);

      const jobs: Job[] = [];
      for (let i = 0; i < 5; i++) {
        const job = await queue.add('once', { tenant: 'once' });
        jobs.push(job);
        await until(() => indexed.includes(job.id as string));
      }
      for (const job of jobs) {
        expect(indexed.filter((id) => id === job.id)).toHaveLength(1);
      }
    });

    it('keeps a batch it cannot park and retries it until the retry set comes back', async () => {
      const errors: { error: Error; context: IndexerErrorContext }[] = [];
      const indexer = makeIndexer(index, {
        maxRetries: 1,
        sweepEvery: false,
        onError: (error, context) => errors.push({ error, context }),
      });
      await indexer.start();
      await queue.add('good', { tenant: 'fine' });
      await until(async () => (await find('tenant', 'fine')).length === 1);
      await until(async () => (await redis.get(index.keys.checkpoint)) !== null);
      const before = (await redis.get(index.keys.checkpoint)) as string;

      const poisoned = poisonIndexJobs();
      const sadd = jest.spyOn(redis, 'sadd').mockRejectedValue(new Error('retry set down'));
      const poison = await queue.add('poison', { tenant: 'bad' });

      await until(() => sadd.mock.calls.length >= 3, 5000);
      const parkFailures = errors.filter((entry) => entry.error.message === 'retry set down');
      expect(parkFailures).toHaveLength(1);
      expect(parkFailures[0].context).toEqual({ jobIds: [poison.id] });
      expect(await redis.get(index.keys.checkpoint)).toEqual(before);
      expect(await redis.exists(index.keys.heartbeat)).toBe(1);
      const failing = await readStatus(index);
      expect(failing.health).toBe('degraded');
      expect(failing.reasons).toEqual(['PENDING_RETRIES']);
      expect(failing.pendingRetries).toBe(1);

      poisoned.mockRestore();
      sadd.mockRestore();
      await until(async () => (await find('tenant', 'bad')).length === 1, 5000);
      expect(await find('tenant', 'bad')).toEqual([poison.id]);
      await until(
        async () => compareStreamIds((await redis.get(index.keys.checkpoint)) as string, before) > 0
      );
      await indexer.sweep();
      expect((await readStatus(index)).health).toBe('ok');
    });

    it('reports a failed batch once with all of its job ids', async () => {
      poisonIndexJobs();
      const errors: { error: Error; context: IndexerErrorContext }[] = [];
      const indexer = makeIndexer(index, {
        maxRetries: 0,
        sweepEvery: false,
        onError: (error, context) => errors.push({ error, context }),
      });
      const jobs = await queue.addBulk(
        Array.from({ length: 3 }, () => ({ name: 'poison', data: { tenant: 'bad' } }))
      );
      await indexer.start();

      await until(async () => (await redis.scard(index.keys.retry)) === 3);
      const failures = errors.filter((entry) => entry.error.message === 'poisoned');
      expect(failures).toHaveLength(1);
      expect([...(failures[0].context.jobIds ?? [])].sort()).toEqual(
        jobs.map((job) => job.id as string).sort()
      );
    });

    it('rejects start after startTimeout when the feed cannot connect, and stops', async () => {
      const indexer = makeIndexer(index, {
        connection: { host: '127.0.0.1', port: 1, db: connection.db },
        startTimeout: 300,
        onError: () => undefined,
      });

      const outcome = await Promise.race([
        indexer.start().then(
          () => 'started',
          (error: Error) => error.message
        ),
        sleep(3000).then(() => 'hung'),
      ]);
      expect(outcome).toContain('300');
      expect((await readStatus(index)).health).not.toBe('ok');
      expect(await redis.exists(index.keys.heartbeat)).toBe(0);
      const stopped = await Promise.race([
        indexer.stop().then(() => 'stopped'),
        sleep(3000).then(() => 'hung'),
      ]);
      expect(stopped).toBe('stopped');
    });

    it('disconnects the duplicated client of an instance connection when start times out', async () => {
      const unreachable = new IORedis({
        host: '127.0.0.1',
        port: 1,
        maxRetriesPerRequest: null,
      });
      unreachable.on('error', () => undefined);
      const opened: QueueEvents[] = [];
      const ready = QueueEvents.prototype.waitUntilReady;
      jest.spyOn(QueueEvents.prototype, 'waitUntilReady').mockImplementation(function (
        this: QueueEvents
      ) {
        opened.push(this);
        return ready.call(this);
      });
      const indexer = makeIndexer(index, {
        connection: unreachable as unknown as SearchIndexerOptions['connection'],
        startTimeout: 300,
        onError: () => undefined,
      });

      await expect(indexer.start()).rejects.toThrow('300');
      const internals = opened[0] as unknown as {
        connection?: { _client?: IORedis };
        backend?: { connection?: { _client?: IORedis } };
      };
      const client = (internals.connection ?? internals.backend?.connection)?._client;
      expect(client).toBeDefined();
      let reconnects = 0;
      client!.on('reconnecting', () => reconnects++);
      await sleep(2500);
      expect(reconnects).toBe(0);
      unreachable.disconnect();
    });

    it('stop() in the same tick abandons a start that is waiting for the feed', async () => {
      const indexer = makeIndexer(index, {
        connection: { host: '127.0.0.1', port: 1, db: connection.db },
        onError: () => undefined,
      });
      const started = indexer.start().then(
        () => 'resolved',
        (error: Error) => error.message
      );

      const stopped = await Promise.race([
        indexer.stop().then(() => 'stopped'),
        sleep(3000).then(() => 'hung'),
      ]);
      expect(stopped).toBe('stopped');
      expect(await started).toBe('resolved');
      expect((await readStatus(index)).health).not.toBe('ok');
    });

    it('reports a feed that an unparseable event keeps ending and drops its heartbeat', async () => {
      const errors: Error[] = [];
      const indexer = makeIndexer(index, {
        sweepEvery: false,
        onError: (error) => errors.push(error),
      });
      await indexer.start();
      await queue.add('before', { tenant: 'before' });
      await until(async () => (await find('tenant', 'before')).length === 1);
      expect((await readStatus(index)).health).toBe('ok');

      await redis.xadd(
        queue.keys.events,
        '*',
        'event',
        'progress',
        'jobId',
        'nobody',
        'data',
        'not json'
      );

      const parseErrors = () => errors.filter((error) => error.name === 'SyntaxError').length;
      await until(() => parseErrors() >= 1, 3000);
      await sleep(3000);
      expect(parseErrors()).toBeGreaterThanOrEqual(2);
      expect(parseErrors()).toBeLessThanOrEqual(3);
      expect((await readStatus(index)).health).not.toBe('ok');
      await until(async () => (await redis.exists(index.keys.heartbeat)) === 0, 3000);
    });

    it('recovers from a 12 s outage of the index Redis and keeps running', async () => {
      const proxy = await startProxy(connection);
      const through = { host: '127.0.0.1', port: proxy.port, db: connection.db };
      const proxied = new IORedis({ ...through, enableOfflineQueue: false });
      const target = new RedisSearchIndex({ connection: proxied, queue, fields: FIELDS, prefix });
      const errors: Error[] = [];
      const indexer = makeIndexer(target, {
        sweepEvery: 1000,
        onError: (error) => errors.push(error),
      });
      proxied.on('error', () => undefined);

      try {
        await new Promise((resolve) => proxied.once('ready', resolve));
        await indexer.start();
        const ids: string[] = [];
        let producing = true;
        const producer = (async () => {
          while (producing) {
            ids.push((await queue.add('outage', { tenant: 'outage' })).id as string);
            await sleep(20);
          }
        })();

        await sleep(500);
        proxy.pause();
        await sleep(12000);
        expect((await readStatus(index)).health).not.toBe('ok');
        proxy.resume();
        await sleep(500);
        producing = false;
        await producer;

        await until(() => allKnown(ids), 30000);
        await until(async () => (await readStatus(index)).health === 'ok', 10000);
        expect(await allKnown(ids)).toBe(true);
        expect(errors.length).toBeGreaterThan(0);
      } finally {
        await indexer.stop();
        proxied.disconnect();
        await proxy.close();
      }
    }, 70000);

    it('keeps a retried job that comes back while the retry set drains', async () => {
      const indexer = makeIndexer(index, { sweepEvery: false });
      await indexer.start();
      await redis.sadd(index.keys.retry, 'order-1');
      const original = index.removeJobs.bind(index);
      jest.spyOn(index, 'removeJobs').mockImplementationOnce(async (jobIds: string[]) => {
        const seen = new Promise((resolve) => indexer.once('indexed', resolve));
        await queue.add('back', { tenant: 'back' }, { jobId: 'order-1' });
        await seen;
        return original(jobIds);
      });

      await indexer.sweep();
      expect(await index.known(['order-1'])).toEqual([true]);
      expect(await redis.scard(index.keys.retry)).toBe(0);
    });

    it('clears a stale backfill flag at start and keeps it set while any backfill runs', async () => {
      await redis.hset(index.keys.stats, 'backfillRunning', '1');
      const indexer = makeIndexer(index, { sweepEvery: false });
      await indexer.start();
      expect(await redis.hget(index.keys.stats, 'backfillRunning')).toBe('0');

      let release!: () => void;
      const gate = new Promise<void>((resolve) => (release = resolve));
      jest
        .spyOn(backfillModule, 'backfillQueue')
        .mockImplementationOnce(async () => {
          await gate;
          return { jobs: 0, durationMs: 0 };
        })
        .mockResolvedValueOnce({ jobs: 0, durationMs: 0 });

      const slow = indexer.backfill();
      await indexer.backfill();
      expect(await redis.hget(index.keys.stats, 'backfillRunning')).toBe('1');
      release();
      await slow;
      expect(await redis.hget(index.keys.stats, 'backfillRunning')).toBe('0');
    });

    it('deletes the heartbeat later when stop cannot', async () => {
      const indexer = makeIndexer(index, { sweepEvery: false, onError: () => undefined });
      await indexer.start();
      jest.spyOn(redis, 'del').mockRejectedValueOnce(new Error('del down'));

      await indexer.stop();
      expect(await redis.exists(index.keys.heartbeat)).toBe(1);
      await until(async () => (await redis.exists(index.keys.heartbeat)) === 0, 3000);
    });

    it('starts and follows the feed while a retried job keeps failing', async () => {
      poisonIndexJobs();
      const errors: { error: Error; jobIds?: string[] }[] = [];
      const indexer = makeIndexer(index, {
        maxRetries: 0,
        onError: (error, context) => errors.push({ error, jobIds: context.jobIds }),
      });
      await indexer.start();
      const poison = await queue.add('poison', { tenant: 'bad' });
      await until(async () => (await redis.sismember(index.keys.retry, poison.id as string)) === 1);
      await indexer.stop();
      errors.length = 0;

      const restarted = makeIndexer(index, {
        onError: (error, context) => errors.push({ error, jobIds: context.jobIds }),
      });
      await restarted.start();
      expect(errors.flatMap((entry) => entry.jobIds ?? [])).toContain(poison.id);

      const good = await queue.add('good', { tenant: 'after-poison' });
      await until(async () => (await find('tenant', 'after-poison')).length === 1);
      expect(await find('tenant', 'after-poison')).toEqual([good.id]);
      expect(await redis.sismember(index.keys.retry, poison.id as string)).toBe(1);
    });
    const clientsInDb = async () =>
      ((await redis.client('LIST')) as string)
        .split('\n')
        .filter((line) => line.includes(` db=${connection.db} `)).length;

    it('opens the feed off a queue connection instance with the default retry limit', async () => {
      const before = await clientsInDb();
      const shared = new IORedis(connection);
      const owner = new Queue(queueName, {
        connection: shared as unknown as SearchIndexerOptions['connection'] & object,
      });
      await owner.waitUntilReady();
      const target = new RedisSearchIndex({
        connection: redis,
        queue: owner,
        fields: FIELDS,
        prefix,
      });
      const indexer = new SearchIndexer(target, { backfillOnStart: false, sweepEvery: false });

      try {
        await indexer.start();
        const job = await owner.add('shared', { tenant: 'shared' });
        await until(async () => (await find('tenant', 'shared')).length === 1);
        expect(await find('tenant', 'shared')).toEqual([job.id]);
      } finally {
        await indexer.stop();
        await owner.close();
        await shared.quit();
      }
      await until(async () => (await clientsInDb()) <= before, 5000);
    });

    it('indexes the batch mates of a job whose field extractor throws and reports it', async () => {
      const target = new RedisSearchIndex({
        connection: redis,
        queue,
        prefix,
        fields: {
          name: 'name',
          tenant: (job: Job) => {
            if (job.data.tenant === 'boom') throw new Error('extractor broke');
            return job.data.tenant;
          },
        },
      });
      const errors: { error: Error; context: IndexerErrorContext }[] = [];
      const indexer = makeIndexer(target, {
        sweepEvery: false,
        onError: (error, context) => errors.push({ error, context }),
      });
      const [first, boom, last] = await queue.addBulk([
        { name: 'mate', data: { tenant: 'fine' } },
        { name: 'broken', data: { tenant: 'boom' } },
        { name: 'mate', data: { tenant: 'fine' } },
      ]);
      await indexer.start();

      await until(async () => (await find('tenant', 'fine', target)).length === 2);
      expect((await find('tenant', 'fine', target)).sort()).toEqual([first.id, last.id].sort());
      await until(async () => (await find('name', 'broken', target)).length === 1);
      expect(await find('tenant', 'boom', target)).toEqual([]);
      expect(await redis.scard(target.keys.retry)).toBe(0);
      const failures = errors.filter((entry) => entry.error.message === 'extractor broke');
      expect(failures).toHaveLength(1);
      expect(failures[0].context).toEqual({ jobIds: [boom.id] });
    });

    const breakFeed = async (outageMs: number) => {
      const proxy = await startProxy(connection);
      const indexer = makeIndexer(index, {
        connection: { host: '127.0.0.1', port: proxy.port, db: connection.db },
        startTimeout: 300,
        sweepEvery: false,
        onError: () => undefined,
      });
      const backfills: unknown[] = [];
      indexer.on('backfilled', (result) => backfills.push(result));
      const internals = indexer as unknown as { events?: QueueEvents };
      try {
        await indexer.start();
        await internals.events!.close();
        proxy.pause();
        const job = await queue.add('gap', { tenant: 'gap' });
        await sleep(outageMs);
        proxy.resume();
        await until(() => internals.events !== undefined, 20000);
        await until(async () => (await find('tenant', 'gap')).length === 1);
        expect(await find('tenant', 'gap')).toEqual([job.id]);
        await sleep(300);
        return backfills.length;
      } finally {
        await indexer.stop();
        await proxy.close();
      }
    };

    it('fills gaps after reopening a feed, however briefly it was down', async () => {
      expect(await breakFeed(1000)).toBe(1);
    });

    it('reports another indexer of the queue that indexes different fields', async () => {
      const errors: Error[] = [];
      const indexer = makeIndexer(index, {
        sweepEvery: false,
        onError: (error) => errors.push(error),
      });
      await indexer.start();
      const other = new RedisSearchIndex({
        connection: redis,
        queue,
        fields: { tenant: 'data.tenant' },
        prefix,
      });
      await makeIndexer(other, { sweepEvery: false }).start();
      const beat = () => (indexer as unknown as { beat(watch: boolean): Promise<void> }).beat(true);

      await beat();
      await beat();

      expect(errors.map((error) => error.message)).toEqual([
        `Another indexer of ${queueName} indexes the fields ["tenant"], this one indexes ["name","tenant"]`,
      ]);
      expect(await redis.hget(index.keys.stats, 'fields')).toBe('["name","tenant"]');
    });

    it('reports a failing heartbeat and sweep once per failure streak', async () => {
      const errors: Error[] = [];
      const indexer = makeIndexer(index, {
        sweepEvery: 20,
        sweepIdleEvery: 20,
        onError: (error) => errors.push(error),
      });
      await indexer.start();
      const count = (message: string) => errors.filter((error) => error.message === message).length;
      const beat = () => (indexer as unknown as { beat(): Promise<void> }).beat();

      let set = jest.spyOn(redis, 'set').mockRejectedValue(new Error('beat down'));
      await beat();
      await beat();
      await beat();
      expect(count('beat down')).toBe(1);
      set.mockRestore();
      await beat();
      set = jest.spyOn(redis, 'set').mockRejectedValue(new Error('beat down'));
      await beat();
      expect(count('beat down')).toBe(2);
      set.mockRestore();

      const commands = redis as unknown as { bbSearchSweepRange(): Promise<string[]> };
      const failSweep = () => {
        const sweep = jest
          .spyOn(commands, 'bbSearchSweepRange')
          .mockRejectedValue(new Error('sweep down'));
        const smembers = jest.spyOn(redis, 'smembers').mockRejectedValue(new Error('retry down'));
        return { sweep, smembers };
      };
      let failing = failSweep();
      await until(() => failing.sweep.mock.calls.length >= 5);
      expect(count('sweep down')).toBe(1);
      expect(count('retry down')).toBe(1);
      failing.sweep.mockRestore();
      failing.smembers.mockRestore();
      await new Promise((resolve) => indexer.once('swept', resolve));
      failing = failSweep();
      await until(() => failing.sweep.mock.calls.length >= 5);
      expect(count('sweep down')).toBe(2);
      expect(count('retry down')).toBe(2);
    });

    it('ends running when start follows stop on a running indexer', async () => {
      const indexer = makeIndexer();
      await indexer.start();
      void indexer.stop();
      await indexer.start();

      const job = await queue.add('after-stop', { tenant: 'stop-start' });
      await until(async () => (await find('tenant', 'stop-start')).length === 1);
      expect(await find('tenant', 'stop-start')).toEqual([job.id]);
      expect(await redis.exists(index.keys.heartbeat)).toBe(1);
    });

    it('ends running when start, stop and start overlap', async () => {
      const indexer = makeIndexer();
      const first = indexer.start();
      const stopped = indexer.stop();
      await indexer.start();
      await Promise.all([first, stopped]);

      const job = await queue.add('overlap', { tenant: 'overlap' });
      await until(async () => (await find('tenant', 'overlap')).length === 1);
      expect(await find('tenant', 'overlap')).toEqual([job.id]);
      expect(await redis.exists(index.keys.heartbeat)).toBe(1);
    });
  });
}
