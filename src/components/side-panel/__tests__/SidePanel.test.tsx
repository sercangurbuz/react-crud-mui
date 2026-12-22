import { fireEvent } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';

import { renderWithAct, screen } from '../../../test-setup/test-utils';
import SidePanel from '../SidePanel';

describe('SidePanel', () => {
  test('calls onItemClick with the selected item', async () => {
    const onItemClick = vi.fn();
    await renderWithAct(
      <SidePanel
        items={[
          { key: 'dashboard', name: 'Dashboard' },
          { key: 'users', name: 'Users' },
        ]}
        activeKey="users"
        onItemClick={onItemClick}
      />,
    );

    fireEvent.click(screen.getByText('Dashboard'));
    expect(onItemClick).toHaveBeenCalledWith(expect.objectContaining({ key: 'dashboard' }));
  });
});
