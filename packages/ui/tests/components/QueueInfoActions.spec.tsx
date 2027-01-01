import type { AppQueue } from '@bull-board/api/typings/app';
import { fireEvent, screen, waitFor } from '@testing-library/react';
import { ConcurrencyModal } from '../../src/components/ConcurrencyModal/ConcurrencyModal';
import { QueueInfoModal } from '../../src/components/QueueInfoModal/QueueInfoModal';
import { useSettingsStore } from '../../src/hooks/useSettings';
import { createWrapper, deferred, makeQueue, render } from '../testUtils';

beforeEach(() => {
  useSettingsStore.setState({ pollingInterval: 0 });
});

function renderInfo(overrides: Partial<AppQueue> = {}) {
  const queue = makeQueue('Emails.Welcome', overrides);
  const api = {
    getQueueConcurrency: jest.fn(async () => ({ globalConcurrency: 17 })),
    setGlobalConcurrency: jest.fn(async () => ({})),
    getQueues: jest.fn(() => Promise.resolve({ queues: [queue] })),
    getQueueWorkers: jest.fn(() => Promise.resolve({ workers: null })),
    getQueueDefaultJobOptions: jest.fn(() => Promise.resolve({})),
    getQueueRateLimit: jest.fn(() =>
      Promise.resolve({ supported: true, rateLimit: { max: 500, duration: 60_000 } })
    ),
  };
  const { Wrapper } = createWrapper({ api });
  render(<QueueInfoModal open queue={queue} onClose={() => {}} />, { wrapper: Wrapper });
  return api;
}

describe('QueueInfoModal edit actions', () => {
  it('opens the concurrency dialog from the row showing the value', async () => {
    const api = renderInfo();

    fireEvent.click(await screen.findByLabelText('QUEUE.ACTIONS.SET_CONCURRENCY'));

    const input = await screen.findByRole('spinbutton');
    expect((input as HTMLInputElement).value).toBe('17');
    api.getQueueConcurrency.mockResolvedValueOnce({ globalConcurrency: 23 });
    fireEvent.change(input, { target: { value: '23' } });
    fireEvent.click(screen.getByText('CONCURRENCY.SAVE'));
    expect(await screen.findByText('23')).toBeTruthy();
    expect(api.setGlobalConcurrency).toHaveBeenCalledWith('Emails.Welcome', 23);
  });

  it('opens the rate limit dialog from the row showing the value', async () => {
    renderInfo();

    fireEvent.click(await screen.findByLabelText('QUEUE.ACTIONS.SET_RATE_LIMIT'));

    expect(await screen.findByText('RATE_LIMIT.DESCRIPTION')).toBeTruthy();
  });

  it('offers neither on a read-only queue', async () => {
    renderInfo({ readOnlyMode: true });

    await waitFor(() => expect(screen.getByText('QUEUE.INFO.OVERVIEW')).toBeTruthy());
    expect(screen.queryByLabelText('QUEUE.ACTIONS.SET_CONCURRENCY')).toBeNull();
    expect(screen.queryByLabelText('QUEUE.ACTIONS.SET_RATE_LIMIT')).toBeNull();
  });

  it('offers neither on a Bull queue', async () => {
    renderInfo({ type: 'bull', supportsGlobalRateLimit: false });

    await waitFor(() => expect(screen.getByText('QUEUE.INFO.OVERVIEW')).toBeTruthy());
    expect(screen.queryByLabelText('QUEUE.ACTIONS.SET_CONCURRENCY')).toBeNull();
    expect(screen.queryByLabelText('QUEUE.ACTIONS.SET_RATE_LIMIT')).toBeNull();
  });
});

it('loads the saved limit before allowing edits from a queue action', async () => {
  const pending = deferred<{ globalConcurrency: number }>();
  const api = { getQueueConcurrency: () => pending.promise };
  const { Wrapper } = createWrapper({ api });
  render(<ConcurrencyModal open queue={makeQueue('First')} onClose={() => {}} />, {
    wrapper: Wrapper,
  });
  expect(screen.queryByRole('spinbutton')).toBeNull();
  expect(screen.getByText('CONCURRENCY.SAVE').closest('button')?.disabled).toBe(true);
  pending.resolve({ globalConcurrency: 42 });
  const input = await screen.findByRole('spinbutton');
  expect((input as HTMLInputElement).value).toBe('42');
});

it('keeps saving disabled when the queue action cannot read the limit', async () => {
  const api = {
    getQueueConcurrency: async () => {
      throw new Error('Read failed');
    },
  };
  const { Wrapper } = createWrapper({ api });
  render(<ConcurrencyModal open queue={makeQueue('First')} onClose={() => {}} />, {
    wrapper: Wrapper,
  });
  expect(await screen.findByText('ERRORS.INTERNAL_SERVER_ERROR')).toBeTruthy();
  expect(screen.queryByRole('spinbutton')).toBeNull();
  expect(screen.getByText('CONCURRENCY.SAVE').closest('button')?.disabled).toBe(true);
});
