import { describe, expect, test } from 'vitest';

import { renderWithAct, screen } from '../../../test-setup/test-utils';
import Header from '../Header';

describe('Header', () => {
  test('renders its title, helper text, and right-side content', async () => {
    await renderWithAct(
      <Header header="Users" helperText="Manage accounts" rightContent={<button>Save</button>} />,
    );

    expect(screen.getByText('Users')).toBeInTheDocument();
    expect(screen.getByText('Manage accounts')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
  });
});
