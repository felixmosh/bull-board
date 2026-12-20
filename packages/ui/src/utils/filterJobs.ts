import type { AppJob } from '@bull-board/api/typings/app';

export function jobIdFrom(text: string): string {
  return text.trim().replace(/^#(?=\d+$)/, '');
}

export function filterJobs(jobs: AppJob[], text: string): AppJob[] {
  const term = jobIdFrom(text).toLowerCase();
  return jobs.filter(
    ({ id, name }) => `${id}`.toLowerCase().includes(term) || `${name}`.toLowerCase().includes(term)
  );
}
