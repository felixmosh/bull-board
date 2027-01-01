import { act, fireEvent, screen } from '@testing-library/react';
import { Title } from '../../src/components/Title/Title';
import { useSettingsStore } from '../../src/hooks/useSettings';
import { createWrapper, deferred, makeQueue, render } from '../testUtils';

beforeEach(() => {
  jest.useFakeTimers();
  useSettingsStore.setState({ pollingInterval: 5 });
});

afterEach(() => {
  jest.useRealTimers();
});

function renderTitle() {
  const queues = ['First', 'Second'].map((name) =>
    makeQueue(name, { readOnlyMode: true, supportsGlobalRateLimit: false })
  );
  const api = {
    getQueues: jest.fn(async () => ({ queues })),
    getQueueWorkers: async () => ({ workers: null }),
    getQueueDefaultJobOptions: async () => ({}),
    getQueueConcurrency: jest.fn(
      async (name: string): Promise<{ globalConcurrency: number | null }> => ({
        globalConcurrency: name === 'First' ? 12 : 24,
      })
    ),
  };
  const { Wrapper, history } = createWrapper({ api });
  history.push('/queue/First');
  render(<Title />, { wrapper: Wrapper });
  return { api, history };
}

it('reads only the open queue and follows changes to the polling interval', async () => {
  const { api, history } = renderTitle();
  const info = await screen.findByLabelText('QUEUE.INFO.TITLE');
  expect(api.getQueueConcurrency).not.toHaveBeenCalled();
  fireEvent.click(info);
  expect(await screen.findByText('12')).toBeTruthy();
  expect(screen.queryByLabelText('QUEUE.ACTIONS.SET_CONCURRENCY')).toBeNull();

  api.getQueueConcurrency.mockResolvedValueOnce({ globalConcurrency: 16 });
  await act(async () => jest.advanceTimersByTimeAsync(5000));
  expect(await screen.findByText('16')).toBeTruthy();
  expect(api.getQueueConcurrency).toHaveBeenCalledTimes(2);

  act(() => useSettingsStore.setState({ pollingInterval: 20 }));
  await act(async () => jest.advanceTimersByTimeAsync(15000));
  expect(api.getQueueConcurrency).toHaveBeenCalledTimes(2);
  await act(async () => jest.advanceTimersByTimeAsync(5000));
  expect(api.getQueueConcurrency).toHaveBeenCalledTimes(3);

  act(() => useSettingsStore.setState({ pollingInterval: -1 }));
  await act(async () => jest.advanceTimersByTimeAsync(30000));
  expect(api.getQueueConcurrency).toHaveBeenCalledTimes(3);

  act(() => history.push('/queue/Second'));
  expect(await screen.findByText('24')).toBeTruthy();
  act(() => history.push('/'));
  act(() => useSettingsStore.setState({ pollingInterval: 5 }));
  await act(async () => jest.advanceTimersByTimeAsync(11000));
  expect(api.getQueueConcurrency.mock.calls.map(([name]) => name)).toEqual([
    'First',
    'First',
    'First',
    'Second',
  ]);
});

it('hides cached limits on return until the selected queue confirms its value', async () => {
  const { api, history } = renderTitle();
  fireEvent.click(await screen.findByLabelText('QUEUE.INFO.TITLE'));
  expect(await screen.findByText('12')).toBeTruthy();
  act(() => history.push('/queue/Second'));
  expect(await screen.findByText('24')).toBeTruthy();

  const pending = deferred<{ globalConcurrency: null }>();
  api.getQueueConcurrency.mockReturnValueOnce(pending.promise);
  act(() => history.push('/queue/First'));
  expect(screen.queryByText('24')).toBeNull();
  expect(screen.queryByText('12')).toBeNull();
  expect(screen.queryByText('QUEUE.INFO.NOT_SET')).toBeNull();
  pending.resolve({ globalConcurrency: null });
  expect(await screen.findByText('QUEUE.INFO.NOT_SET')).toBeTruthy();
});
