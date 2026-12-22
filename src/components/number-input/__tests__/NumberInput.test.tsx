import { describe, expect, test } from 'vitest';

import { renderWithAct, screen } from '../../../test-setup/test-utils';
import NumberInput from '../NumberInput';

describe('NumberInput', () => {
  test('renders the labeled input and its value', async () => {
    await renderWithAct(<NumberInput label="Amount" value={125} />);

    expect(screen.getByRole('textbox', { name: 'Amount' })).toHaveValue('125');
  });
});
