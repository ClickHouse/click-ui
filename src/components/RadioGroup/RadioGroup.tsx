import { Radio, RadioGroup as SdkRadioGroup, RadioIndicator } from '@ui-sdk/react/radio';
import { createContext, useContext, useId } from 'react';
import { GenericLabel } from '@/components/GenericLabel';
import { Label } from '@/components/Label';
import { Error, FormElementContainer, FormRoot } from '@/components/FormContainer';
import { cn, cva } from '@/lib/cva';
import type { RadioGroupItemProps, RadioGroupProps } from './RadioGroup.types';
import styles from './RadioGroup.module.css';

const radioGroupVariants = cva(styles['radio-group'], {
  variants: {
    inline: {
      true: styles['radio-group_inline'],
      false: styles['radio-group_inline_false'],
    },
    error: {
      true: styles['radio-group_error'],
      false: '',
    },
  },
  defaultVariants: {
    inline: true,
    error: false,
  },
});

// The group's `disabled`, so each radio also gets the native `disabled`
// attribute and not only `aria-disabled`.
const RadioGroupDisabledContext = createContext(false);

export const RadioGroup = ({
  children,
  inline,
  orientation,
  dir,
  error,
  itemDir,
  label,
  disabled,
  id,
  className,
  onValueChange,
  ...props
}: RadioGroupProps) => {
  return (
    <FormRoot
      $orientation={orientation}
      $dir={dir}
      $addLabelPadding
    >
      <FormElementContainer>
        <SdkRadioGroup
          aria-orientation={inline ? 'horizontal' : 'vertical'}
          disabled={disabled}
          id={id}
          dir={itemDir}
          {...props}
          onValueChange={(value, details) => {
            // `null` only comes from a form reset with no default value, which
            // the public callback never reported.
            if (value !== null) {
              onValueChange?.(value, details);
            }
          }}
          className={cn(
            radioGroupVariants({
              inline: inline === false ? false : true,
              error: !!error,
            }),
            className
          )}
        >
          <RadioGroupDisabledContext.Provider value={!!disabled}>
            {children}
          </RadioGroupDisabledContext.Provider>
        </SdkRadioGroup>
        {!!error && error !== true && <Error>{error}</Error>}
      </FormElementContainer>
      {label && (
        <Label
          htmlFor={id}
          disabled={disabled}
          error={!!error}
        >
          {label}
        </Label>
      )}
    </FormRoot>
  );
};

const RadioGroupItem = ({
  id,
  label,
  value,
  disabled,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-deprecated -- kept out of the wrapper's DOM props; the prop is a documented no-op
  required: _required,
  className,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  'aria-describedby': ariaDescribedBy,
  ...props
}: RadioGroupItemProps) => {
  const defaultId = useId();
  const groupDisabled = useContext(RadioGroupDisabledContext);
  return (
    <FormRoot
      $orientation="horizontal"
      $dir="end"
      $addLabelPadding={false}
      {...props}
      className={cn(styles.item, className)}
    >
      <Radio
        value={value}
        id={id ?? defaultId}
        disabled={disabled || groupDisabled}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        className={styles['radio-input']}
      >
        <RadioIndicator className={styles['radio-indicator']} />
      </Radio>
      {label && (
        <GenericLabel
          htmlFor={id ?? defaultId}
          disabled={disabled}
        >
          {label}
        </GenericLabel>
      )}
    </FormRoot>
  );
};

RadioGroupItem.displayName = 'RadioGroupItem';
RadioGroup.Item = RadioGroupItem;
