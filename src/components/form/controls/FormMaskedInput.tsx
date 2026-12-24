import { FieldValues } from 'react-hook-form';

import MaskedInput, { MaskedInputProps } from '../../masked-input/MaskedInput';
import isNil from '../../misc/isNil';
import Field, { ControlCommonProps } from '../Field';

export type StoreValue = 'masked' | 'unmasked' | 'stripped';

export interface FormMaskedInputProps<TFieldValues extends FieldValues = FieldValues>
  extends Omit<MaskedInputProps, 'name'>,
    ControlCommonProps<TFieldValues> {
  /**
   * Controls which value is stored in the form.
   * - 'masked'   → full masked value including formatting, e.g. "+90(533) 213-33-93"
   * - 'unmasked' → only user-typed characters,              e.g. "332133393"
   * - 'stripped' → masked value with formatting chars removed, e.g. "+905332133393"
   * @default 'masked'
   */
  storeValue?: StoreValue;
}

function resolveStoreValue(maskedValue: string, unmaskedValue: string, storeValue: StoreValue) {
  switch (storeValue) {
    case 'unmasked':
      return unmaskedValue;
    case 'stripped':
      return maskedValue.replace(/[^a-zA-Z0-9+]/g, '');
    default:
      return maskedValue;
  }
}

function FormMaskedInput<TFieldValues extends FieldValues = FieldValues>({
  name,
  disabled,
  formControlProps,
  fieldProps,
  storeValue = 'masked',
  helperText,
  ...inputProps
}: FormMaskedInputProps<TFieldValues>) {
  return (
    <Field
      name={name}
      render={(field, { invalid, error }) => (
        <MaskedInput
          {...inputProps}
          {...field}
          value={isNil(field.value) ? '' : field.value}
          error={invalid}
          helperText={error?.message || helperText}
          onChange={(maskedValue, unmaskedValue) => {
            const value = resolveStoreValue(maskedValue, unmaskedValue, storeValue);
            field.onChange({ target: { name: field.name, value }, type: 'change' });
            inputProps?.onChange?.(maskedValue, unmaskedValue);
          }}
          onBlur={(e) => {
            field.onBlur();
            inputProps?.onBlur?.(e);
          }}
        />
      )}
      disabled={disabled}
      formControlProps={formControlProps}
      {...fieldProps}
    />
  );
}

export default FormMaskedInput;
