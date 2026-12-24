import { forwardRef, useEffect, useRef, useState } from 'react';
import { useIMask } from 'react-imask';

import { useForkRef } from '@mui/material/utils';
import { type FactoryOpts } from 'imask';
import capitalize from 'lodash.capitalize';

import Input, { InputProps } from '../input/Input';
import useCreateMask from './hooks/useCreateMask';

export interface MaskedInputProps extends Omit<InputProps, 'value' | 'defaultValue' | 'onChange' | 'ref'> {
  /** IMask mask, using IMask's pattern syntax. */
  mask: FactoryOpts['mask'];
  maskRepeat?: number;
  lazy?: boolean;
  placeholderChar?: string;
  overwrite?: boolean;
  definitions?: Record<string, RegExp>;
  value?: string;
  defaultValue?: string;
  onChange?: (maskedValue: string, unmaskedValue: string) => void;
}

const MaskedInput = forwardRef<HTMLInputElement, MaskedInputProps>(function MaskedInput(
  {
    mask,
    maskRepeat,
    lazy = false,
    placeholderChar = '_',
    overwrite = true,
    definitions,
    caseType = 'normal',
    value,
    defaultValue,
    onChange,
    inputRef,
    ...inputProps
  },
  ref,
) {
  const maskValue = useCreateMask({ mask, maskRepeat });
  const [displayValue, setDisplayValue] = useState(value ?? defaultValue ?? '');
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const { ref: maskElementRef, maskRef } = useIMask<HTMLInputElement>(
    {
      mask: maskValue,
      lazy,
      placeholderChar,
      overwrite,
      definitions,
      prepare: (chars, masked) => {
        switch (caseType) {
          case 'upperCase':
            return chars.toUpperCase();
          case 'lowerCase':
            return chars.toLowerCase();
          case 'firstUpper':
            return chars
              .split(' ')
              .map((part, index) =>
                index > 0 || !masked.value || masked.value.endsWith(' ')
                  ? capitalize(part)
                  : part.toLowerCase(),
              )
              .join(' ');
          default:
            return chars;
        }
      },
    } as FactoryOpts,
    {
      onAccept(maskedValue, instance, event) {
        setDisplayValue(maskedValue);
        // IMask also accepts changes made while synchronizing props.
        if (event) {
          onChangeRef.current?.(maskedValue, instance.unmaskedValue);
        }
      },
    },
  );

  const setInputRef = useForkRef(maskElementRef, ref, inputRef);

  useEffect(() => {
    const instance = maskRef.current;
    if (!instance) return;
    const nextValue = value ?? displayValue;
    if (instance.value !== nextValue) instance.value = nextValue;
    setDisplayValue(instance.value);
  }, [value, displayValue, maskRef, maskValue]);

  return (
    <Input
      {...inputProps}
      inputRef={setInputRef}
      value={displayValue}
      onChange={() => {}}
    />
  );
});

export default MaskedInput;
