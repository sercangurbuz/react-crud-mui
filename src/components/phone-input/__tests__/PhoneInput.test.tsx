import { describe, expect, test } from 'vitest';

import { renderWithAct, screen } from '../../../test-setup/test-utils';
import PhoneInput from '../PhoneInput';

describe('PhoneInput', () => {
  test('renders the phone number textbox', async () => {
    await renderWithAct(<PhoneInput label="Phone" value="+905551234567" />);

    expect(screen.getByRole('textbox', { name: 'Phone' })).toBeInTheDocument();
  });
});
