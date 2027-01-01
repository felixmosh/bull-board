import { queueProvider } from '../providers/queue';
import type { GetQueueConcurrencyResponse } from '../schemas/responses';
import type { BullBoardRequest } from '../types';

export const getGlobalConcurrencyHandler = queueProvider<
  GetQueueConcurrencyResponse,
  BullBoardRequest
>(async (_req, queue) => ({ body: { globalConcurrency: await queue.getGlobalConcurrency() } }), {
  skipReadOnlyModeCheck: true,
});
