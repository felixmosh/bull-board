import { createBullBoard } from '@bull-board/api';
import { BullAdapter } from '@bull-board/api/bullAdapter';
import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';
import { BaseAdapter } from '@bull-board/api/dist/queueAdapters/base';
import type { AppQueue, QueueWorker } from '@bull-board/api/typings/app';
import type {
  GetQueuesHasWorkersResponse,
  GetQueueWorkersResponse,
} from '@bull-board/api/typings/responses';
import { ExpressAdapter } from '@bull-board/express';
import Bull from 'bull';
import { Queue, Worker, type WorkerOptions } from 'bullmq';
import { Redis } from 'ioredis';
import request from 'supertest';

const connection = {
  host: process.env.REDIS_HOST || 'localhost',
  port: +(process.env.REDIS_PORT || 6379),
};

async function fetchWorkers(
  serverAdapter: ExpressAdapter,
  queueName: string
): Promise<GetQueueWorkersResponse> {
  const res = await request(serverAdapter.getRouter())
    .get(`/api/queues/${encodeURIComponent(queueName)}/workers`)
    .expect(200);
  return JSON.parse(res.text);
}

async function fetchQueues(serverAdapter: ExpressAdapter): Promise<AppQueue[]> {
  const res = await request(serverAdapter.getRouter()).get('/api/queues').expect(200);
  return JSON.parse(res.text).queues;
}

async function fetchHasWorkers(
  serverAdapter: ExpressAdapter,
  queues?: string[]
): Promise<GetQueuesHasWorkersResponse['hasWorkers']> {
  const res = await request(serverAdapter.getRouter())
    .get('/api/queues/has-workers')
    .query(queues ? { queues: queues.map(encodeURIComponent).join(',') } : {})
    .expect(200);
  return JSON.parse(res.text).hasWorkers;
}

function namedAdapters(queue: Queue, names: string[]): BullMQAdapter[] {
  return names.map((name) => {
    const adapter = new BullMQAdapter(queue);
    jest.spyOn(adapter, 'getName').mockReturnValue(name);
    return adapter;
  });
}

/** The worker registers its blocking connection asynchronously, right after it starts. */
async function waitForWorkers(
  serverAdapter: ExpressAdapter,
  queueName: string
): Promise<QueueWorker[]> {
  for (let attempt = 0; attempt < 40; attempt++) {
    const { workers } = await fetchWorkers(serverAdapter, queueName);
    if (workers?.length) {
      return workers;
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  throw new Error(`No workers showed up for "${queueName}"`);
}

async function startQueue(name: string): Promise<Queue> {
  const queue = new Queue(name, { connection });
  await queue.waitUntilReady();
  return queue;
}

async function startWorker(
  name: string,
  opts: Omit<WorkerOptions, 'connection'> = {}
): Promise<Worker> {
  const worker = new Worker(name, async () => 'ok', { connection, ...opts });
  await worker.waitUntilReady();
  return worker;
}

describe('Queue workers', () => {
  let serverAdapter: ExpressAdapter;

  beforeEach(() => {
    serverAdapter = new ExpressAdapter();
  });

  describe('BullMQAdapter', () => {
    let queue: Queue;
    let worker: Worker | undefined;

    afterEach(async () => {
      await worker?.close();
      worker = undefined;
      await queue.obliterate({ force: true }).catch(() => {});
      await queue.close();
    });

    it('reports an empty list when nothing is consuming the queue', async () => {
      queue = await startQueue('WorkerlessBullMQ');
      createBullBoard({ queues: [new BullMQAdapter(queue)], serverAdapter });

      const { workers } = await fetchWorkers(serverAdapter, 'WorkerlessBullMQ');
      expect(workers).toEqual([]);
    });

    it('reports a connected worker with its name, address and age', async () => {
      queue = await startQueue('WatchedBullMQ');
      createBullBoard({ queues: [new BullMQAdapter(queue)], serverAdapter });

      worker = await startWorker('WatchedBullMQ', { name: 'crunch-1' });

      const workers = await waitForWorkers(serverAdapter, 'WatchedBullMQ');
      expect(workers).toHaveLength(1);
      expect(workers[0]).toEqual({
        id: expect.stringMatching(/^\d+$/),
        name: 'crunch-1',
        addr: expect.stringContaining(':'),
        age: expect.any(Number),
      });
    });

    it('leaves the name empty for an unnamed worker', async () => {
      queue = await startQueue('AnonymousBullMQ');
      createBullBoard({ queues: [new BullMQAdapter(queue)], serverAdapter });

      worker = await startWorker('AnonymousBullMQ');

      const workers = await waitForWorkers(serverAdapter, 'AnonymousBullMQ');
      expect(workers[0].name).toBeNull();
    });

    it('answers with a null list when the queue cannot be asked', async () => {
      queue = await startQueue('UnreachableBullMQ');
      const adapter = new BullMQAdapter(queue);
      jest.spyOn(adapter, 'getWorkers').mockRejectedValue(new Error('Connection is closed'));
      createBullBoard({ queues: [adapter], serverAdapter });

      const { workers } = await fetchWorkers(serverAdapter, 'UnreachableBullMQ');
      expect(workers).toBeNull();
    });

    it('resolves a queue that carries a prefix', async () => {
      queue = await startQueue('PrefixedBullMQ');
      createBullBoard({
        queues: [new BullMQAdapter(queue, { prefix: 'prefixed/' })],
        serverAdapter,
      });

      const { workers } = await fetchWorkers(serverAdapter, 'prefixed/PrefixedBullMQ');
      expect(workers).toEqual([]);
    });

    it('answers 404 for a queue the board does not know', async () => {
      queue = await startQueue('KnownBullMQ');
      createBullBoard({ queues: [new BullMQAdapter(queue)], serverAdapter });

      const res = await request(serverAdapter.getRouter())
        .get('/api/queues/NoSuchQueue/workers')
        .expect(404);

      expect(JSON.parse(res.text).error).toEqual({ key: 'ERRORS.QUEUE_NOT_FOUND' });
    });

    it('serves a read only queue, since the list changes nothing', async () => {
      queue = await startQueue('ReadOnlyBullMQ');
      createBullBoard({
        queues: [new BullMQAdapter(queue, { readOnlyMode: true })],
        serverAdapter,
      });

      const { workers } = await fetchWorkers(serverAdapter, 'ReadOnlyBullMQ');
      expect(workers).toEqual([]);
    });
  });

  describe('BullAdapter', () => {
    let queue: Bull.Queue;

    afterEach(async () => {
      await queue.obliterate({ force: true }).catch(() => {});
      await queue.close();
    });

    it('reports the queue own blocking connection once it processes', async () => {
      queue = new Bull('WatchedBull', { redis: connection });
      queue.on('error', () => {});
      createBullBoard({ queues: [new BullAdapter(queue)], serverAdapter });

      queue.process(async () => 'ok');

      const workers = await waitForWorkers(serverAdapter, 'WatchedBull');
      expect(workers[0]).toEqual({
        id: expect.stringMatching(/^\d+$/),
        name: null,
        addr: expect.stringContaining(':'),
        age: expect.any(Number),
      });
    });
  });

  describe('BullMQ queues sharing Redis', () => {
    const prefix = 'board:w:test';
    let redis: Redis;
    let queues: Queue[];
    let worker: Worker | undefined;

    beforeEach(async () => {
      redis = new Redis(connection);
      const shared = redis as unknown as WorkerOptions['connection'];
      queues = [
        new Queue('Shared', { connection: shared, prefix }),
        new Queue('Idle', { connection: shared, prefix }),
        new Queue('Separate', { connection }),
        new Queue('Idle2', { connection: shared, prefix }),
        new Queue('Shared', { connection: shared, prefix: 'other' }),
      ];
      await Promise.all(queues.map((queue) => queue.waitUntilReady()));
      const adapters = queues.map(
        (queue) =>
          new BullMQAdapter(queue, { prefix: queue.opts.prefix === 'other' ? 'other-' : '' })
      );
      createBullBoard({ queues: adapters, serverAdapter });
    });

    afterEach(async () => {
      jest.restoreAllMocks();
      await worker?.close();
      worker = undefined;
      await Promise.all(
        queues.map(async (queue) => {
          await queue.obliterate({ force: true });
          await queue.close();
        })
      );
      redis.disconnect();
    });

    it('reads one list across concurrency slots and refreshes it after expiry', async () => {
      worker = await startWorker('Shared', { prefix, name: 'one:w:two' });
      await waitForWorkers(serverAdapter, 'Shared');
      const command = jest.spyOn(redis, 'client');

      expect(await fetchHasWorkers(serverAdapter)).toEqual({
        Shared: true,
        Idle: false,
        Idle2: false,
        Separate: false,
        'other-Shared': false,
      });
      await fetchHasWorkers(serverAdapter);
      expect(command.mock.calls).toEqual([['LIST']]);

      await worker.close();
      worker = undefined;
      jest.spyOn(Date, 'now').mockReturnValue(Date.now() + 30_001);
      expect((await fetchHasWorkers(serverAdapter)).Shared).toBe(false);
      expect(command.mock.calls).toEqual([['LIST'], ['LIST']]);
    });

    it('shares a failed lookup only within its connection', async () => {
      const command = jest.spyOn(redis, 'client').mockRejectedValue(new Error('NOPERM'));
      expect(await fetchHasWorkers(serverAdapter, ['Shared', 'Idle', 'Separate'])).toEqual({
        Shared: null,
        Idle: null,
        Separate: false,
      });
      expect(command).toHaveBeenCalledTimes(1);
    });
  });

  describe('hasWorkers across the board', () => {
    let queue: Queue;
    let worker: Worker | undefined;

    afterEach(async () => {
      jest.restoreAllMocks();
      await worker?.close();
      worker = undefined;
      await queue.obliterate({ force: true }).catch(() => {});
      await queue.close();
    });

    it('is false while nothing is consuming the queue', async () => {
      queue = await startQueue('FlagWorkerless');
      createBullBoard({ queues: [new BullMQAdapter(queue)], serverAdapter });

      expect(await fetchHasWorkers(serverAdapter)).toEqual({ FlagWorkerless: false });
    });

    it('turns true once a worker connects', async () => {
      queue = await startQueue('FlagWatched');
      createBullBoard({ queues: [new BullMQAdapter(queue)], serverAdapter });

      worker = await startWorker('FlagWatched');
      await waitForWorkers(serverAdapter, 'FlagWatched');

      expect(await fetchHasWorkers(serverAdapter)).toEqual({ FlagWatched: true });
    });

    it('is null for a queue that cannot be reached, leaving the rest of the board alone', async () => {
      queue = await startQueue('FlagReachable');
      const broken = new BullMQAdapter(queue);
      jest.spyOn(broken, 'getName').mockReturnValue('FlagBroken');
      jest.spyOn(broken, 'getWorkers').mockRejectedValue(new Error('Connection is closed'));
      createBullBoard({ queues: [broken, new BullMQAdapter(queue)], serverAdapter });

      expect(await fetchHasWorkers(serverAdapter)).toEqual({
        FlagBroken: null,
        FlagReachable: false,
      });
    });

    it('leaves out a queue the request is not allowed to see', async () => {
      queue = await startQueue('FlagVisible');
      const hidden = new BullMQAdapter(queue);
      jest.spyOn(hidden, 'getName').mockReturnValue('FlagHidden');
      hidden.setVisibilityGuard(() => false);
      const getWorkers = jest.spyOn(hidden, 'getWorkers');
      createBullBoard({ queues: [hidden, new BullMQAdapter(queue)], serverAdapter });

      expect(await fetchHasWorkers(serverAdapter)).toEqual({ FlagVisible: false });
      expect(getWorkers).not.toHaveBeenCalled();
    });

    it('is not part of the polled queue listing', async () => {
      queue = await startQueue('FlagListing');
      const adapter = new BullMQAdapter(queue);
      const getWorkers = jest.spyOn(adapter, 'getWorkers');
      createBullBoard({ queues: [adapter], serverAdapter });

      const [appQueue] = await fetchQueues(serverAdapter);
      expect(appQueue).not.toHaveProperty('hasWorkers');
      expect(getWorkers).not.toHaveBeenCalled();
    });

    it('asks only about the queues named in the request', async () => {
      queue = await startQueue('FlagNamed');
      const [asked, skipped] = namedAdapters(queue, ['Flag,Asked', 'FlagSkipped']);
      const skippedGetWorkers = jest.spyOn(skipped, 'getWorkers');
      createBullBoard({ queues: [asked, skipped], serverAdapter });

      expect(await fetchHasWorkers(serverAdapter, ['Flag,Asked', 'NoSuchQueue'])).toEqual({
        'Flag,Asked': false,
      });
      expect(skippedGetWorkers).not.toHaveBeenCalled();
    });

    it('leaves out a named queue the request is not allowed to see', async () => {
      queue = await startQueue('FlagNamedHidden');
      const [hidden] = namedAdapters(queue, ['FlagNamedHidden']);
      hidden.setVisibilityGuard(() => false);
      createBullBoard({ queues: [hidden], serverAdapter });

      expect(await fetchHasWorkers(serverAdapter, ['FlagNamedHidden'])).toEqual({});
    });

    it('asks a few queues at a time instead of all at once', async () => {
      queue = await startQueue('FlagBounded');
      const adapters = namedAdapters(
        queue,
        Array.from({ length: 12 }, (_, i) => `FlagBounded${i}`)
      );
      let inFlight = 0;
      let peak = 0;
      for (const adapter of adapters) {
        jest.spyOn(adapter, 'getWorkers').mockImplementation(async () => {
          peak = Math.max(peak, ++inFlight);
          await new Promise((resolve) => setTimeout(resolve, 10));
          inFlight--;
          return [];
        });
      }
      createBullBoard({ queues: adapters, serverAdapter });

      const flags = await fetchHasWorkers(serverAdapter);

      expect(Object.keys(flags)).toHaveLength(12);
      expect(peak).toBe(4);
    });

    it('shares one answer per queue between requests until it expires', async () => {
      queue = await startQueue('FlagCached');
      const adapter = new BullMQAdapter(queue);
      const getWorkers = jest.spyOn(adapter, 'getWorkers');
      createBullBoard({ queues: [adapter], serverAdapter });

      await Promise.all([fetchHasWorkers(serverAdapter), fetchHasWorkers(serverAdapter)]);
      await fetchHasWorkers(serverAdapter, ['FlagCached']);
      expect(getWorkers).toHaveBeenCalledTimes(1);

      const now = Date.now();
      jest.spyOn(Date, 'now').mockReturnValue(now + 30_001);
      await fetchHasWorkers(serverAdapter);
      expect(getWorkers).toHaveBeenCalledTimes(2);
    });
  });

  describe('hasWorkers for a Bull queue', () => {
    let queue: Bull.Queue;

    afterEach(async () => {
      jest.restoreAllMocks();
      await queue.obliterate({ force: true }).catch(() => {});
      await queue.close();
    });

    it('turns true once the queue processes', async () => {
      queue = new Bull('FlagBull', { redis: connection });
      queue.on('error', () => {});
      createBullBoard({ queues: [new BullAdapter(queue)], serverAdapter });
      expect(await fetchHasWorkers(serverAdapter)).toEqual({ FlagBull: false });

      queue.process(async () => 'ok');
      await waitForWorkers(serverAdapter, 'FlagBull');
      const now = Date.now();
      jest.spyOn(Date, 'now').mockReturnValue(now + 30_001);

      expect(await fetchHasWorkers(serverAdapter)).toEqual({ FlagBull: true });
    });
  });

  describe('BaseAdapter', () => {
    it('reports null for an adapter that does not implement it', async () => {
      await expect(BaseAdapter.prototype.getWorkers.call({} as any)).resolves.toBeNull();
    });

    it('reports null when the redis provider blocks CLIENT LIST', () => {
      const normalize = (BaseAdapter.prototype as any).normalizeWorkers.bind({});

      expect(normalize(undefined)).toBeNull();
      expect(normalize([{ name: 'GCP does not support client list' }])).toBeNull();
      expect(normalize([])).toEqual([]);
    });

    it('keeps a worker the backend reports by name only, as postgres does', () => {
      const normalize = (BaseAdapter.prototype as any).normalizeWorkers.bind({});

      expect(normalize([{ name: 'pgq', rawname: 'bull:cGdx:w:crunch' }], ':w:')).toEqual([
        { id: null, name: 'crunch', addr: null, age: null },
      ]);
    });

    it('reads a worker name only for a library that passes its separator', () => {
      const normalize = (BaseAdapter.prototype as any).normalizeWorkers.bind({});
      const clients = [{ id: '7', addr: '10.0.0.1:5000', age: '3', name: 'bull:q:w:crunch-1' }];

      expect(normalize(clients, ':w:')[0].name).toBe('crunch-1');
      // Bull has no notion of a named worker, so it passes nothing and every worker is unnamed.
      expect(normalize(clients)[0].name).toBeNull();
    });
  });

  describe('visibility guard', () => {
    let queue: Queue;

    afterEach(async () => {
      await queue.obliterate({ force: true }).catch(() => {});
      await queue.close();
    });

    it('hides a queue the request is not allowed to see', async () => {
      queue = await startQueue('HiddenBullMQ');
      const adapter = new BullMQAdapter(queue);
      adapter.setVisibilityGuard(() => false);
      createBullBoard({ queues: [adapter], serverAdapter });

      const res = await request(serverAdapter.getRouter())
        .get('/api/queues/HiddenBullMQ/workers')
        .expect(404);

      expect(JSON.parse(res.text).error).toEqual({ key: 'ERRORS.QUEUE_NOT_FOUND' });
      expect(await fetchQueues(serverAdapter)).toEqual([]);
    });
  });

  describe('uiConfig.showWorkers', () => {
    let queue: Queue;

    afterEach(async () => {
      await queue.obliterate({ force: true }).catch(() => {});
      await queue.close();
    });

    it.each(['/api/queues/OptedOutBullMQ/workers', '/api/queues/has-workers'])(
      'refuses %s when the board opted out, without asking redis',
      async (route) => {
        queue = await startQueue('OptedOutBullMQ');
        const adapter = new BullMQAdapter(queue);
        const getWorkers = jest.spyOn(adapter, 'getWorkers');
        createBullBoard({
          queues: [adapter],
          serverAdapter,
          options: { uiConfig: { showWorkers: false } },
        });

        const res = await request(serverAdapter.getRouter()).get(route).expect(403);

        expect(JSON.parse(res.text)).toEqual({ error: { key: 'ERRORS.WORKERS_DISABLED' } });
        expect(getWorkers).not.toHaveBeenCalled();
      }
    );

    it('serves the route when the setting is left alone', async () => {
      queue = await startQueue('DefaultBullMQ');
      createBullBoard({ queues: [new BullMQAdapter(queue)], serverAdapter });

      const { workers } = await fetchWorkers(serverAdapter, 'DefaultBullMQ');
      expect(workers).toEqual([]);
    });
  });
});
