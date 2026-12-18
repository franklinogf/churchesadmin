import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { cn } from '@/lib/utils';
import type { InputBaseProps } from '@/types';
import { useId, type ComponentProps } from 'react';
import CurrencyInput from 'react-currency-input-field';

type CurrencyFieldProps = InputBaseProps & Omit<ComponentProps<typeof CurrencyInput>, 'onFocus' | 'customInput'>;

/**
 * Pads the raw (unformatted) value with trailing zeros up to `decimalScale` decimals, e.g. `100` => `100.00`.
 * Returns `undefined` when the field is empty.
 */
function padDecimals(formattedValue: string, decimalScale: number): string | undefined {
  const raw = formattedValue.replace(/[^\d.-]/g, '');
  if (raw === '' || raw === '-') {
    return undefined;
  }
  const [integer = '0', decimals = ''] = raw.split('.');
  return `${integer === '' ? '0' : integer}.${decimals.padEnd(decimalScale, '0')}`;
}

export function CurrencyField({
  required,
  error,
  label,
  disabled,
  className,
  placeholder = '0.00',
  decimalScale = 2,
  allowNegativeValue = false,
  onBlur,
  onValueChange,
  ...props
}: CurrencyFieldProps) {
  const id = useId();
  return (
    <Field data-disabled={disabled} data-invalid={!!error} className={className}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <InputGroup>
        <CurrencyInput
          id={id}
          disabled={disabled}
          required={required}
          className={cn({
            'border-red-600 ring-offset-red-600 focus-visible:ring-red-600 dark:border-red-400 dark:ring-offset-red-400 dark:focus-visible:ring-red-400':
              error,
          })}
          onFocus={(e) => {
            e.target.select();
          }}
          customInput={InputGroupInput}
          allowNegativeValue={allowNegativeValue}
          onValueChange={onValueChange}
          onBlur={(e) => {
            const padded = padDecimals(e.target.value, decimalScale);
            if (padded !== undefined) {
              onValueChange?.(padded, props.name, undefined);
            }
            onBlur?.(e);
          }}
          decimalScale={decimalScale}
          placeholder={placeholder}
          {...props}
        />
        <InputGroupAddon>$</InputGroupAddon>
      </InputGroup>

      <FieldError>{error}</FieldError>
    </Field>
  );
}
