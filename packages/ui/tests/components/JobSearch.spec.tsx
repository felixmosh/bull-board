import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { JobSearch } from '../../src/components/JobSearch/JobSearch';
import { createWrapper, render } from '../testUtils';

const props = {
  queueName: 'orders',
  active: null,
  pageFilter: null,
  onPageFilterChange: () => {},
};

it.each([[['name']], [['name', 'data.tenantId']]])(
  'submits on Enter with fields %j',
  async (fields) => {
    const { Wrapper, history } = createWrapper({ api: {} });
    render(<JobSearch {...props} fields={fields} />, { wrapper: Wrapper });

    await userEvent.type(screen.getByRole('searchbox'), 'acme{Enter}');

    expect(history.location.pathname).toBe('/queue/orders');
    expect(new URLSearchParams(history.location.search).get('q')).toBe('acme');
    expect(new URLSearchParams(history.location.search).get('field')).toBe('name');
  }
);

it('moves focus to the value input after a field is picked', async () => {
  const user = userEvent.setup();
  const { Wrapper, history } = createWrapper({ api: {} });
  render(<JobSearch {...props} fields={['name', 'data.tenantId']} />, { wrapper: Wrapper });

  await user.click(screen.getByRole('combobox'));
  await user.click(await screen.findByRole('option', { name: 'data.tenantId' }));
  await waitFor(() => expect(document.activeElement).toBe(screen.getByRole('searchbox')));
  await user.keyboard('acme{Enter}');

  const params = new URLSearchParams(history.location.search);
  expect(params.get('field')).toBe('data.tenantId');
  expect(params.get('q')).toBe('acme');
});
