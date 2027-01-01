import type { MetricsHistoryGranularity } from '@bull-board/api/typings/app';
import type { ThroughputRow } from '../../ThroughputAreaChart/throughputSeries';

export const VOLUME_RANGES = ['60m', '24h', '7d', '30d'] as const;
export type VolumeRange = (typeof VOLUME_RANGES)[number];

export type HistoryVolumeRange = Exclude<VolumeRange, '60m'>;

export const VOLUME_RANGE_LABEL_KEYS = {
  '60m': 'METRICS.RANGE_60M',
  '24h': 'METRICS.RANGE_24H',
  '7d': 'METRICS.RANGE_7D',
  '30d': 'METRICS.RANGE_30D',
} as const;

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

interface HistoryRangeSpec {
  granularity: MetricsHistoryGranularity;
  stepMs: number;
  buckets: number;
}

export const HISTORY_RANGES: Record<HistoryVolumeRange, HistoryRangeSpec> = {
  '24h': { granularity: 'hour', stepMs: HOUR_MS, buckets: 24 },
  '7d': { granularity: 'hour', stepMs: HOUR_MS, buckets: 7 * 24 },
  '30d': { granularity: 'day', stepMs: DAY_MS, buckets: 30 },
};

/**
 * UTC-aligned window that ends with the current (partial) bucket. It only moves when a new
 * bucket starts, so the history query key stays stable between polls.
 */
export function historyWindow(spec: HistoryRangeSpec, nowMs: number) {
  const currentStart = Math.floor(nowMs / spec.stepMs) * spec.stepMs;
  return {
    from: currentStart - (spec.buckets - 1) * spec.stepMs,
    to: currentStart + spec.stepMs - 1,
  };
}

/** The history provider omits buckets with no activity. Zero-fill them so idle time reads flat. */
export function fillBuckets(
  rows: ThroughputRow[],
  from: number,
  spec: HistoryRangeSpec
): ThroughputRow[] {
  const byTs = new Map(rows.map((row) => [row.x, row]));
  return Array.from({ length: spec.buckets }, (_, index) => {
    const x = from + index * spec.stepMs;
    return byTs.get(x) ?? { x, completed: 0, failed: 0 };
  });
}
