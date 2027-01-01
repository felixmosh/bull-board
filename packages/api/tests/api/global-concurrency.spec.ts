import { createBullBoard } from '@bull-board/api';
import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';
import { ExpressAdapter } from '@bull-board/express';
import { Queue } from 'bullmq';
import request from 'supertest';

describe('Global Concurrency', () => {
  let serverAdapter: ExpressAdapter;
  let testQueue: Queue;
  const connection = {
    host: process.env.REDIS_HOST || 'localhost',
    port: +(process.env.REDIS_PORT || 6379),
  };

  beforeEach(async () => {
    serverAdapter = new ExpressAdapter();
    testQueue = new Queue('ConcurrencyTest', { connection });
    await testQueue.removeGlobalConcurrency();
  });

  afterEach(async () => {
    try {
      await testQueue.obliterate({ force: true });
    } catch (_error) {
      // Queue might already be obliterated
    }
    await testQueue.close();
  });

  it('skips concurrency on dashboard loads and reads it on demand in read-only mode', async () => {
    await testQueue.setGlobalConcurrency(7);
    const adapter = new BullMQAdapter(testQueue, { readOnlyMode: true });
    const read = jest.spyOn(adapter, 'getGlobalConcurrency');
    createBullBoard({ queues: [adapter], serverAdapter });
    const agent = request(serverAdapter.getRouter());

    for (const activeQueue of ['', testQueue.name]) {
      const { body } = await agent
        .get('/api/queues')
        .query({ omitConcurrency: true, activeQueue })
        .expect(200);
      expect(body.queues[0]).not.toHaveProperty('globalConcurrency');
      expect(body.queues[0].counts.waiting).toBe(0);
    }
    expect(read).not.toHaveBeenCalled();

    const path = `/api/queues/${testQueue.name}/concurrency`;
    await agent.get(path).expect(200, { globalConcurrency: 7 });
    await testQueue.removeGlobalConcurrency();
    await agent.get(path).expect(200, { globalConcurrency: null });
    await agent.get('/api/queues/Unknown/concurrency').expect(404);
  });

  it('should return globalConcurrency as null when not set', async () => {
    createBullBoard({
      queues: [new BullMQAdapter(testQueue)],
      serverAdapter,
    });

    await request(serverAdapter.getRouter())
      .get('/api/queues')
      .expect(200)
      .then((res) => {
        const queues = JSON.parse(res.text).queues;
        expect(queues[0].globalConcurrency).toBeNull();
      });
  });

  it('should set global concurrency', async () => {
    createBullBoard({
      queues: [new BullMQAdapter(testQueue)],
      serverAdapter,
    });

    await request(serverAdapter.getRouter())
      .put(`/api/queues/${testQueue.name}/concurrency`)
      .send({ concurrency: 5 })
      .expect(200);

    await request(serverAdapter.getRouter())
      .get('/api/queues')
      .expect(200)
      .then((res) => {
        const queues = JSON.parse(res.text).queues;
        expect(queues[0].globalConcurrency).toBe(5);
      });
  });

  it('should remove global concurrency when set to 0', async () => {
    await testQueue.setGlobalConcurrency(10);

    createBullBoard({
      queues: [new BullMQAdapter(testQueue)],
      serverAdapter,
    });

    await request(serverAdapter.getRouter())
      .put(`/api/queues/${testQueue.name}/concurrency`)
      .send({ concurrency: 0 })
      .expect(200);

    await request(serverAdapter.getRouter())
      .get('/api/queues')
      .expect(200)
      .then((res) => {
        const queues = JSON.parse(res.text).queues;
        expect(queues[0].globalConcurrency).toBeNull();
      });
  });

  it('should return 400 for negative concurrency', async () => {
    createBullBoard({
      queues: [new BullMQAdapter(testQueue)],
      serverAdapter,
    });

    await request(serverAdapter.getRouter())
      .put(`/api/queues/${testQueue.name}/concurrency`)
      .send({ concurrency: -1 })
      .expect(400)
      .then((res) => {
        const body = JSON.parse(res.text);
        expect(body.error).toEqual({ key: 'ERRORS.INVALID_CONCURRENCY' });
      });
  });

  it('should return 400 for non-integer concurrency', async () => {
    createBullBoard({
      queues: [new BullMQAdapter(testQueue)],
      serverAdapter,
    });

    await request(serverAdapter.getRouter())
      .put(`/api/queues/${testQueue.name}/concurrency`)
      .send({ concurrency: 2.5 })
      .expect(400);
  });

  it('should return 400 for non-number concurrency', async () => {
    createBullBoard({
      queues: [new BullMQAdapter(testQueue)],
      serverAdapter,
    });

    await request(serverAdapter.getRouter())
      .put(`/api/queues/${testQueue.name}/concurrency`)
      .send({ concurrency: 'high' })
      .expect(400);
  });

  it('should return 405 in read-only mode', async () => {
    createBullBoard({
      queues: [new BullMQAdapter(testQueue, { readOnlyMode: true })],
      serverAdapter,
    });

    await request(serverAdapter.getRouter())
      .put(`/api/queues/${testQueue.name}/concurrency`)
      .send({ concurrency: 5 })
      .expect(405);
  });

  it('should return 404 for non-existent queue', async () => {
    createBullBoard({
      queues: [new BullMQAdapter(testQueue)],
      serverAdapter,
    });

    await request(serverAdapter.getRouter())
      .put('/api/queues/NonExistentQueue/concurrency')
      .send({ concurrency: 5 })
      .expect(404);
  });
});
