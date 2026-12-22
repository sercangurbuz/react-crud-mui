import { fireEvent } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';

import { renderWithAct, screen } from '../../../test-setup/test-utils';
import MoreButton from '../MoreButton';

describe('MoreButton', () => {
  test('opens its menu and invokes an option', async () => {
    const onClick = vi.fn();
    await renderWithAct(
      <MoreButton options={[{ key: 'edit', children: 'Edit', onClick }]} />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'more' }));
    fireEvent.click(await screen.findByText('Edit'));
    expect(onClick).toHaveBeenCalledOnce();
  });
});
