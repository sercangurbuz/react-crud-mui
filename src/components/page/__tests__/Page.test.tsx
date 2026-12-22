import { describe, expect, test } from 'vitest';

import { renderWithAct, screen } from '../../../test-setup/test-utils';
import Page from '../Page';

describe('Page', () => {
  test('renders its header, tabs, and selected tab content', async () => {
    await renderWithAct(
      <Page
        header="Orders"
        tabs={[
          { key: 'open', value: 'open', label: 'Open', children: <div>Open orders</div> },
          { key: 'closed', value: 'closed', label: 'Closed', children: <div>Closed orders</div> },
        ]}
      >
        <div>Page content</div>
      </Page>,
    );

    expect(screen.getByText('Orders')).toBeInTheDocument();
    expect(screen.getByText('Open')).toBeInTheDocument();
    expect(screen.getByText('Open orders')).toBeInTheDocument();
  });
});
