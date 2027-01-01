import { useSettingsStore } from './useSettings';

// The recorder updates history, queue age and latency once per minute.
export function useHistoryRefetchInterval() {
  const pollingInterval = useSettingsStore((state) => state.pollingInterval);
  return pollingInterval > 0 ? Math.max(60, pollingInterval) * 1000 : false;
}
