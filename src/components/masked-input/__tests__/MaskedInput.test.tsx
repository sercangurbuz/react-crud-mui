import { createRef, useState } from 'react';
import { useFormContext } from 'react-hook-form';

import { composeStories } from '@storybook/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';

import * as maskedInputStories from '../../../stories/masked-input/masked-input.stories';
import { renderWithAct, screen, waitFor } from '../../../test-setup/test-utils';
import DetailPage from '../../detail-page/pages/DetailPage';
import Field from '../../form/Field';
import MaskedInput from '../MaskedInput';

describe('MaskedInput', () => {
  test('masks user input, forwards its input ref and reports both values', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const ref = createRef<HTMLInputElement>();
    await renderWithAct(<MaskedInput label="Code" mask="00-00" lazy onChange={onChange} ref={ref} />);
    const input = screen.getByRole('textbox', { name: 'Code' });

    await user.type(input, '12x34');

    expect(input).toHaveValue('12-34');
    expect(ref.current).toBe(input);
    expect(onChange).toHaveBeenLastCalledWith('12-34', '1234');
  });

  test('synchronizes controlled values without reporting programmatic changes', async () => {
    const onChange = vi.fn();
    const { rerender } = await renderWithAct(
      <MaskedInput label="Code" mask="00-00" lazy value="12-34" onChange={onChange} />,
    );
    expect(screen.getByRole('textbox', { name: 'Code' })).toHaveValue('12-34');

    rerender(<MaskedInput label="Code" mask="00-00" lazy value="56-78" onChange={onChange} />);
    await waitFor(() => expect(screen.getByRole('textbox', { name: 'Code' })).toHaveValue('56-78'));
    expect(onChange).not.toHaveBeenCalled();
  });

  test('supports uncontrolled defaults, clearing, repetition and case conversion', async () => {
    const user = userEvent.setup();
    await renderWithAct(
      <MaskedInput
        label="Letters"
        mask="a"
        maskRepeat={3}
        lazy
        caseType="upperCase"
        defaultValue="ab"
      />,
    );
    const input = screen.getByRole('textbox', { name: 'Letters' });
    expect(input).toHaveValue('AB');
    await user.clear(input);
    expect(input).toHaveValue('');
    await user.type(input, 'xyz');
    expect(input).toHaveValue('XYZ');
  });

  test('updates form state and forwards masked and unmasked values', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    function FormValue() {
      const { watch } = useFormContext();
      return <span data-testid="form-value">{watch('code')}</span>;
    }
    function Form() {
      return (
        <DetailPage defaultValues={{ code: '' }} showHeader={false}>
          <Field.MaskedInput
            name="code"
            label="Code"
            mask="00-00"
            lazy
            onChange={onChange}
            fieldProps={{ validationMode: 'onBlur' }}
          />
          <FormValue />
        </DetailPage>
      );
    }
    await renderWithAct(<Form />);
    await user.type(screen.getByRole('textbox', { name: 'Code' }), '1234');

    expect(screen.getByRole('textbox', { name: 'Code' })).toHaveValue('12-34');
    expect(screen.getByTestId('form-value')).toHaveTextContent('12-34');
    expect(onChange).toHaveBeenLastCalledWith('12-34', '1234');
  });

  test('allows a controlled parent to accept or reject edits', async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [value, setValue] = useState('');
      return (
        <MaskedInput
          label="Code"
          mask="00-00"
          lazy
          value={value}
          onChange={(masked, unmasked) => {
            if (unmasked.length <= 2) setValue(masked);
          }}
        />
      );
    }
    await renderWithAct(<Controlled />);
    const input = screen.getByRole('textbox', { name: 'Code' });
    await user.type(input, '123');
    expect(input).toHaveValue('12');
  });

  test('shows placeholders while focused when lazy is false', async () => {
    const user = userEvent.setup();
    await renderWithAct(<MaskedInput label="Code" mask="00-00" />);
    const input = screen.getByRole('textbox', { name: 'Code' });
    await user.click(input);
    expect(input).toHaveValue('__-__');
    await user.type(input, '12');
    expect(input).toHaveValue('12-__');
    await user.tab();
    await user.click(input);
    expect(input).toHaveValue('12-__');
  });

  test('applies custom definitions and updates a changed pattern', async () => {
    const user = userEvent.setup();
    const definitions = { X: /[A-F]/ };
    const { rerender } = await renderWithAct(
      <MaskedInput label="Code" mask="XX" definitions={definitions} lazy />,
    );
    const input = screen.getByRole('textbox', { name: 'Code' });
    await user.type(input, 'AGB');
    expect(input).toHaveValue('AB');
    rerender(<MaskedInput label="Code" mask="XX-00" definitions={definitions} lazy />);
    await user.type(input, '12');
    expect(input).toHaveValue('AB-12');
  });

  test('the story validates its displayed phone and repeated digits', async () => {
    const user = userEvent.setup();
    const { Simple } = composeStories(maskedInputStories);
    await renderWithAct(<Simple />);
    const phone = screen.getByRole('textbox', { name: 'Phone' });
    await user.type(phone, '55');
    await waitFor(() => expect(phone).toHaveAttribute('aria-invalid', 'true'));
    await user.type(phone, '1234567');
    await user.type(screen.getByRole('textbox', { name: 'Repeat Sample' }), '1234567890');

    expect(phone).toHaveValue('+90(555) 123-45-67');
    expect(screen.getByText('Value: +905551234567')).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Repeat Sample' })).toHaveValue('1234567890');
    await waitFor(() => expect(phone).toHaveAttribute('aria-invalid', 'false'));

    await user.clear(phone);
    await user.type(phone, '550234567');
    expect(screen.getByText('Value: +905550234567')).toBeInTheDocument();
    await waitFor(() => expect(phone).toHaveAttribute('aria-invalid', 'true'));
  });

  test('the story accepts IPv4 addresses and CIDR prefixes and validates their ranges', async () => {
    const user = userEvent.setup();
    const { Simple } = composeStories(maskedInputStories);
    await renderWithAct(<Simple />);
    const ip = screen.getByRole('textbox', { name: 'IPv4 address' });
    const cidr = screen.getByRole('textbox', { name: 'IPv4 CIDR block' });

    await user.type(ip, '256.168.1.1');
    await waitFor(() => expect(ip).toHaveAttribute('aria-invalid', 'true'));
    await user.clear(ip);
    await user.type(ip, '192.168.1.1');
    expect(ip).toHaveValue('192.168.1.1');
    await waitFor(() => expect(ip).toHaveAttribute('aria-invalid', 'false'));
    await user.clear(ip);
    await user.type(ip, '255.255.255.255a');
    expect(ip).toHaveValue('255.255.255.255');
    await waitFor(() => expect(ip).toHaveAttribute('aria-invalid', 'false'));

    await user.type(cidr, '192.168.1.0/');
    await waitFor(() => expect(cidr).toHaveAttribute('aria-invalid', 'true'));
    await user.type(cidr, '33');
    await waitFor(() => expect(cidr).toHaveAttribute('aria-invalid', 'true'));
    await user.clear(cidr);
    await user.type(cidr, '192.168.1.0/32');
    expect(cidr).toHaveValue('192.168.1.0/32');
    await waitFor(() => expect(cidr).toHaveAttribute('aria-invalid', 'false'));
    await user.clear(cidr);
    await user.type(cidr, '0.0.0.0/0');
    expect(cidr).toHaveValue('0.0.0.0/0');
    await waitFor(() => expect(cidr).toHaveAttribute('aria-invalid', 'false'));
  });
});
