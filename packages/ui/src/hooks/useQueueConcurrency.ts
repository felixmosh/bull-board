import { useQuery } from '@tanstack/react-query';
import { queryKeys } from './queryKeys';
import { useApi } from './useApi';
import { useSettingsStore } from './useSettings';

export function useQueueConcurrency(queueName: string, mode: false | 'info' | 'edit') {
  const api = useApi();
  const pollingInterval = useSettingsStore((state) => state.pollingInterval);
  const { data, isFetchedAfterMount, isError } = useQuery({
    queryKey: queryKeys.queues.concurrency(queueName),
    queryFn: ({ signal }) => api.getQueueConcurrency(queueName, signal),
    enabled: !!mode,
    refetchInterval: mode === 'info' && pollingInterval > 0 ? pollingInterval * 1000 : false,
  });

  // Only a successful read for this opening can establish that a limit is unset.
  return {
    globalConcurrency: isFetchedAfterMount && !isError ? data?.globalConcurrency : undefined,
    loading: !isFetchedAfterMount,
  };
}
