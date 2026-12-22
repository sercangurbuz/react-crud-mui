import { fireEvent } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';

import { renderWithAct, screen } from '../../../test-setup/test-utils';
import ActionCommands from '../ActionCommands';

describe('ActionCommands', () => {
  test('invokes the edit action from its menu', async () => {
    const onEdit = vi.fn();
    await renderWithAct(
      <ActionCommands index={0} onEdit={onEdit} showView={false} showCopy={false} showDelete={false} />,
    );

    fireEvent.click(screen.getByRole('button'));
    fireEvent.click(await screen.findByRole('menuitem'));
    expect(onEdit).toHaveBeenCalledOnce();
  });
});
