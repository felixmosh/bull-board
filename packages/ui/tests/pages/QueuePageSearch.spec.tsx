import type { AppJob, AppQueue } from '@bull-board/api/typings/app';
import type { GetQueuesResponse, SearchJobsResponse } from '@bull-board/api/typings/responses';
import { act, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryHistory } from 'history';
import { useSettingsStore } from '../../src/hooks/useSettings';
import { QueuePage } from '../../src/pages/QueuePage/QueuePage';
import { createWrapper, makeQueue, render } from '../testUtils';

jest.mock('../../src/utils/highlight/highlight', () => ({
  asyncHighlight: async (code: string) => code,
}));

beforeEach(() => {
  useSettingsStore.setState({ pollingInterval: 0, jobsPerPage: 10, confirmJobActions: false });
});

function makeJob(id: string): AppJob {
  return {
    id,
    name: 'order',
    timestamp: 1_700_000_000_000,
    data: { tenantId: 'acme' },
    returnValue: null,
    opts: {},
    progress: 0,
    attempts: 0,
    stacktrace: [],
    failedReason: '',
    isFailed: false,
  } as unknown as AppJob;
}

function renderPage({
  url = '/queue/orders',
  queue = {},
  searchResponses = [{ results: [] }],
  diagnostics = { status: false, inspect: false, coverage: false },
  api = {},
}: {
  url?: string;
  queue?: Partial<AppQueue>;
  searchResponses?: SearchJobsResponse[];
  diagnostics?: { status: boolean; inspect: boolean; coverage: boolean };
  api?: Record<string, unknown>;
} = {}) {
  const queues = [
    makeQueue('orders', {
      searchable: true,
      jobs: [makeJob('page-job')],
      pagination: { pageCount: 3, range: { start: 0, end: 9 } },
      ...queue,
    }),
  ];
  const getQueues = jest.fn(() => Promise.resolve<GetQueuesResponse>({ queues }));
  const getSearchFields = jest.fn(() =>
    Promise.resolve({ fields: ['data.tenantId'], diagnostics })
  );
  const searchJobs = jest.fn();
  searchResponses.forEach((response) => searchJobs.mockResolvedValueOnce(response));
  const history = createMemoryHistory({ initialEntries: [url] });
  const { Wrapper } = createWrapper({
    api: { getQueues, getSearchFields, searchJobs, ...api },
    history,
  });

  const utils = render(<QueuePage />, { wrapper: Wrapper });
  return { ...utils, history, getSearchFields, searchJobs };
}

describe('filtering the loaded page', () => {
  const jobs = [
    makeJob('41'),
    { ...makeJob('42'), name: 'Refund' },
    { ...makeJob('abc-42'), name: 'invoice' },
  ];

  it.each([
    ['42', ['42', 'abc-42']],
    ['#42', ['42', 'abc-42']],
    ['REFUND', ['42']],
  ])('narrows the page to %s without asking the server', async (text, expected) => {
    const { container, getSearchFields, searchJobs } = renderPage({
      queue: { searchable: false, jobs },
    });

    await userEvent.type(await screen.findByRole('searchbox'), text);

    const shown = [...container.querySelectorAll('.jobId')].map((node) =>
      node.textContent?.replace('#', '')
    );
    expect(shown).toEqual(expected);
    expect(getSearchFields).not.toHaveBeenCalled();
    expect(searchJobs).not.toHaveBeenCalled();
  });

  it('disables the queue-wide actions and keeps the pagination', async () => {
    const { container } = renderPage({
      url: '/queue/orders?status=failed',
      queue: { searchable: false, jobs },
    });
    const cleanAll = await screen.findByRole('button', { name: 'QUEUE.ACTIONS.CLEAN_ALL' });
    expect((cleanAll as HTMLButtonElement).disabled).toBe(false);

    await userEvent.type(screen.getByRole('searchbox'), '42');

    expect((cleanAll as HTMLButtonElement).disabled).toBe(true);
    expect(container.querySelector('.pagination')).not.toBeNull();
  });

  it('opens a job that is not on the page by its id', async () => {
    const getJob = jest.fn(() => Promise.resolve({ job: makeJob('900'), status: 'completed' }));
    const { history } = renderPage({
      url: '/queue/orders?status=failed',
      queue: { searchable: false, jobs },
      api: { getJob },
    });

    await userEvent.type(await screen.findByRole('searchbox'), ' #900 {enter}');

    await waitFor(() => expect(history.location.pathname).toBe('/queue/orders/900'));
    expect(history.location.search).toBe('?status=failed');
    expect(getJob).toHaveBeenCalledWith('orders', '900');
  });

  it('stays on the page when no job has the id', async () => {
    const getJob = jest.fn(() => Promise.resolve({ error: { key: 'ERRORS.JOB_NOT_FOUND' } }));
    const { history } = renderPage({ queue: { searchable: false, jobs }, api: { getJob } });

    await userEvent.type(await screen.findByRole('searchbox'), 'nope{enter}');

    await waitFor(() => expect(getJob).toHaveBeenCalled());
    await screen.findByText('QUEUE.SEARCH.PAGE.EMPTY');
    expect(history.location.pathname).toBe('/queue/orders');
  });

  it('does not bring an old page filter back when a search is cleared', async () => {
    const { history } = renderPage({
      url: '/queue/orders?field=data.tenantId&q=42',
      queue: { jobs },
      searchResponses: [{ results: [] }, { results: [] }],
    });
    await userEvent.click(await screen.findByRole('combobox'));
    await userEvent.click(await screen.findByRole('option', { name: 'QUEUE.SEARCH.PAGE.FIELD' }));
    await waitFor(() => expect(history.location.search).toBe(''));

    act(() => history.goBack());
    await waitFor(() => expect(history.location.search).toBe('?field=data.tenantId&q=42'));
    await userEvent.click(screen.getByRole('searchbox'));
    await userEvent.keyboard('{Escape}');

    expect(history.location.search).toBe('');
    expect((screen.getByRole('searchbox') as HTMLInputElement).value).toBe('');
    await screen.findByText('41', { exact: false });
  });

  it('is an extra choice next to the fields of a provider and takes the typed value over', async () => {
    const { history } = renderPage({
      url: '/queue/orders?field=data.tenantId&q=42',
      queue: { jobs },
    });

    await userEvent.click(await screen.findByRole('combobox'));
    await userEvent.click(await screen.findByRole('option', { name: 'QUEUE.SEARCH.PAGE.FIELD' }));

    await waitFor(() => expect(history.location.search).toBe(''));
    expect((screen.getByRole('searchbox') as HTMLInputElement).value).toBe('42');
    await screen.findByText('abc-42', { exact: false });
    expect(screen.queryByText('41', { exact: false })).toBeNull();

    await userEvent.click(screen.getByRole('combobox'));
    await userEvent.click(await screen.findByRole('option', { name: 'data.tenantId' }));
    expect((screen.getByRole('searchbox') as HTMLInputElement).value).toBe('42');
    await userEvent.keyboard('{enter}');
    await waitFor(() => expect(history.location.search).toBe('?field=data.tenantId&q=42'));
  });
});

it('puts the submitted search in the URL and lists the matching jobs instead of the page', async () => {
  const { history, searchJobs } = renderPage({
    searchResponses: [{ results: [{ job: makeJob('hit-1'), status: 'failed' }] }],
  });

  const input = await screen.findByRole('searchbox');
  expect(screen.getByText('data.tenantId')).toBeTruthy();
  await userEvent.type(input, '  acme {enter}');

  await waitFor(() => expect(history.location.search).toBe('?field=data.tenantId&q=acme'));
  await screen.findByText('hit-1', { exact: false });
  expect(screen.queryByText('page-job', { exact: false })).toBeNull();
  expect(searchJobs).toHaveBeenCalledWith('orders', {
    field: 'data.tenantId',
    value: 'acme',
    status: undefined,
    cursor: undefined,
    limit: 20,
  });
});

it.each(['stuck', 'unknown'] as const)(
  'offers only Clean for a %s job, which no tab lists',
  async (status) => {
    const cleanJob = jest.fn(() => Promise.resolve({}));
    renderPage({
      url: '/queue/orders?field=data.tenantId&q=acme',
      searchResponses: [{ results: [{ job: makeJob('orphan'), status }] }, { results: [] }],
      api: { cleanJob },
    });

    await screen.findByText('orphan', { exact: false });
    expect(screen.queryByRole('button', { name: 'JOB.ACTIONS.DUPLICATE' })).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'JOB.ACTIONS.CLEAN' }));

    await waitFor(() => expect(cleanJob).toHaveBeenCalledWith('orders', 'orphan'));
  }
);

it('keeps the latest tab free of job actions', async () => {
  renderPage({ queue: { searchable: false } });

  await screen.findByText('page-job', { exact: false });
  expect(screen.queryByRole('button', { name: 'JOB.ACTIONS.CLEAN' })).toBeNull();
});

it('narrows the search to the selected status and keeps it when switching tabs', async () => {
  const { container, searchJobs } = renderPage({
    url: '/queue/orders?status=failed&field=data.tenantId&q=acme',
  });

  await waitFor(() => expect(searchJobs).toHaveBeenCalled());
  expect(searchJobs.mock.calls[0][1]).toMatchObject({ status: 'failed' });

  const completedTab = container.querySelector('a[href*="status=completed"]');
  expect(completedTab?.getAttribute('href')).toContain('field=data.tenantId&q=acme');
});

it.each([
  ['/queue/orders?status=failed', true],
  ['/queue/orders?status=failed&field=data.tenantId&q=acme', false],
])('on %s shows the bulk actions and pagination: %s', async (url, shown) => {
  const { container } = renderPage({ url });

  await screen.findByRole('searchbox');
  await waitFor(() => expect(!!container.querySelector('.pagination')).toBe(shown));
  expect(!!screen.queryByText('QUEUE.ACTIONS.CLEAN_ALL')).toBe(shown);
});

it('loads the next page with the cursor the provider returned', async () => {
  const { searchJobs } = renderPage({
    url: '/queue/orders?field=data.tenantId&q=acme',
    searchResponses: [
      {
        results: Array.from({ length: 20 }, (_, i) => ({
          job: makeJob(`hit-${i + 1}`),
          status: 'completed' as const,
        })),
        cursor: 'c2',
      },
      { results: [{ job: makeJob('hit-21'), status: 'completed' }] },
    ],
  });

  await userEvent.click(await screen.findByRole('button', { name: 'QUEUE.SEARCH.LOAD_MORE' }));

  await screen.findByText('hit-21', { exact: false });
  expect(screen.getByText('hit-20', { exact: false })).toBeTruthy();
  expect(searchJobs.mock.calls[1][1]).toMatchObject({ cursor: 'c2' });
  expect(screen.queryByRole('button', { name: 'QUEUE.SEARCH.LOAD_MORE' })).toBeNull();
});

it('keeps loading pages until one has matches without a click', async () => {
  const { searchJobs } = renderPage({
    url: '/queue/orders?status=failed&field=data.tenantId&q=acme',
    searchResponses: [
      { results: [], cursor: 'c2' },
      { results: [], cursor: 'c3' },
      { results: [{ job: makeJob('late-hit'), status: 'failed' }] },
    ],
  });

  await screen.findByText('late-hit', { exact: false });
  expect(searchJobs).toHaveBeenCalledTimes(3);
  expect(searchJobs.mock.calls[2][1]).toMatchObject({ cursor: 'c3' });
});

it('stops after five extra pages and offers more when nothing matched yet', async () => {
  const searchJobs = jest.fn((_queue: string, { cursor }: { cursor?: string }) =>
    Promise.resolve<SearchJobsResponse>({ results: [], cursor: `${Number(cursor ?? 0) + 1}` })
  );
  renderPage({
    url: '/queue/orders?status=failed&field=data.tenantId&q=acme',
    api: { searchJobs },
  });

  await screen.findByText('QUEUE.SEARCH.EMPTY_MORE');
  await screen.findByRole('button', { name: 'QUEUE.SEARCH.LOAD_MORE' });
  expect(searchJobs).toHaveBeenCalledTimes(6);
  expect(screen.queryByText('QUEUE.SEARCH.EMPTY')).toBeNull();
});

it('shows the loader instead of the empty state while pages are topped up', async () => {
  let release: (response: SearchJobsResponse) => void = () => {};
  const searchJobs = jest
    .fn()
    .mockResolvedValueOnce({ results: [], cursor: 'c2' })
    .mockImplementationOnce(
      () => new Promise<SearchJobsResponse>((resolve) => (release = resolve))
    );
  renderPage({
    url: '/queue/orders?status=failed&field=data.tenantId&q=acme',
    api: { searchJobs },
  });

  await waitFor(() => expect(searchJobs).toHaveBeenCalledTimes(2));
  expect(screen.queryByText('QUEUE.SEARCH.EMPTY_MORE')).toBeNull();
  expect(screen.queryByText('QUEUE.SEARCH.EMPTY')).toBeNull();
  expect(screen.getByRole('status')).toBeTruthy();
  expect(screen.queryByRole('button', { name: /QUEUE\.SEARCH\.(LOAD_MORE|SEARCHING)/ })).toBeNull();

  release({ results: [{ job: makeJob('late-hit'), status: 'failed' }] });
  await screen.findByText('late-hit', { exact: false });
});

it('clears the search back to the plain job list', async () => {
  const { history } = renderPage({ url: '/queue/orders?status=failed&field=data.tenantId&q=acme' });

  await userEvent.click(await screen.findByRole('button', { name: 'QUEUE.SEARCH.CLEAR' }));

  expect(history.location.search).toBe('?status=failed');
  await screen.findByText('page-job', { exact: false });
});

it('hides the queue-wide tab counts while a search is active', async () => {
  const counts = { ...makeQueue('orders').counts, failed: 7 };
  const plain = renderPage({ url: '/queue/orders', queue: { counts } });
  await screen.findByRole('searchbox');
  expect(plain.container.querySelector('a[href*="status=failed"]')?.textContent).toContain('7');
  plain.unmount();

  const searching = renderPage({
    url: '/queue/orders?field=data.tenantId&q=acme',
    queue: { counts },
  });
  await screen.findByText('QUEUE.SEARCH.EMPTY');
  expect(searching.container.querySelector('a[href*="status=failed"]')?.textContent).not.toContain(
    '7'
  );
});

it('focuses the search box on / and clears an active search on Escape', async () => {
  const { history } = renderPage({ url: '/queue/orders?field=data.tenantId&q=acme' });
  const input = await screen.findByRole('searchbox');

  input.blur();
  await userEvent.keyboard('/');
  expect(document.activeElement).toBe(input);

  await userEvent.keyboard('{Escape}');
  expect(history.location.search).toBe('');
});

describe('search index status', () => {
  const diagnostics = { status: true, inspect: false, coverage: false };

  it('reserves the index slot before the status loads', async () => {
    renderPage({
      diagnostics,
      api: { getSearchStatus: jest.fn(() => new Promise(() => {})) },
    });

    const slot = await screen.findByTestId('search-index-slot');
    expect(slot.querySelector('button')).toBeNull();
  });

  it('shows the index health pill with its reasons in the accessible name', async () => {
    renderPage({
      diagnostics,
      api: {
        getSearchStatus: jest.fn(() =>
          Promise.resolve({ health: 'down', reasons: ['INDEXER_NOT_SEEN'] })
        ),
      },
    });

    const pill = await screen.findByRole('button', { name: /QUEUE\.SEARCH\.INDEX\.DOWN/ });
    expect(pill.getAttribute('aria-label')).toContain('QUEUE.SEARCH.INDEX.REASON.INDEXER_NOT_SEEN');
    expect(pill.textContent).toContain('QUEUE.SEARCH.INDEX.DOWN');
  });

  it.each([
    ['rejects', () => Promise.reject(new Error('Network Error'))],
    [
      'answers with an error body',
      () =>
        Promise.resolve({
          error: { key: 'ERRORS.INTERNAL_SERVER_ERROR' },
          code: 'SEARCH_STATUS_UNAVAILABLE',
        }),
    ],
  ])('shows the pill as offline when the status request %s', async (_label, getSearchStatus) => {
    renderPage({ diagnostics, api: { getSearchStatus: jest.fn(getSearchStatus) } });

    const pill = await screen.findByRole('button', { name: /QUEUE\.SEARCH\.INDEX\.DOWN/ });
    expect(pill.getAttribute('aria-label')).toBe(
      'QUEUE.SEARCH.INDEX.TITLE: QUEUE.SEARCH.INDEX.DOWN'
    );
  });

  it('renders no slot and asks for no status without diagnostics', async () => {
    const getSearchStatus = jest.fn();
    renderPage({ api: { getSearchStatus } });

    await screen.findByRole('searchbox');
    expect(screen.queryByTestId('search-index-slot')).toBeNull();
    expect(getSearchStatus).not.toHaveBeenCalled();
  });
});
