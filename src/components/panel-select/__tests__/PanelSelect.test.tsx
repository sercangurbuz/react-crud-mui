import { fireEvent } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';

import { renderWithAct, screen } from '../../../test-setup/test-utils';
import PanelSelect from '../PanelSelect';

describe('PanelSelect', () => {
  test('calls onChange when a different option is selected', async () => {
    const onChange = vi.fn();
    await renderWithAct(
      <PanelSelect
        data={[
          { value: 'basic', label: 'Basic' },
          { value: 'pro', label: 'Pro' },
        ]}
        value="basic"
        onChange={onChange}
      />,
    );

    fireEvent.click(screen.getByText('Pro'));
    expect(onChange).toHaveBeenCalledWith('pro');
  });
});
