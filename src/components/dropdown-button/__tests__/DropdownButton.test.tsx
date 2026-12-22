import { fireEvent } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';

import { renderWithAct, screen } from '../../../test-setup/test-utils';
import DropdownButton from '../DropdownButton';

describe('DropdownButton', () => {
  test('opens the menu and invokes the chosen option', async () => {
    const onClick = vi.fn();
    await renderWithAct(
      <DropdownButton options={[{ value: 'edit', label: 'Edit', onClick }]}>Actions</DropdownButton>,
    );

    fireEvent.click(screen.getAllByRole('button')[1]);
    fireEvent.click(await screen.findByText('Edit'));
    expect(onClick).toHaveBeenCalledOnce();
  });
});
