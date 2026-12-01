import type { RadioGroup as SdkRadioGroup } from '@ui-sdk/react/radio';
import { ComponentProps, HTMLAttributes, ReactNode } from 'react';

type SdkRadioGroupProps = ComponentProps<typeof SdkRadioGroup<string>>;

/** Second argument of `onValueChange`: why the value changed, and `cancel()`. */
export type RadioGroupChangeDetails = Parameters<
  NonNullable<SdkRadioGroupProps['onValueChange']>
>[1];

export interface RadioGroupProps extends Omit<
  SdkRadioGroupProps,
  'dir' | 'className' | 'children' | 'value' | 'defaultValue' | 'onValueChange'
> {
  className?: string;
  children?: ReactNode;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string, details: RadioGroupChangeDetails) => void;
  /** Lays the items out in a row instead of a column. */
  inline?: boolean;
  /** Puts the label beside (`horizontal`) or above or below (`vertical`) the group. */
  orientation?: 'vertical' | 'horizontal';
  /** Puts the label before (`start`) or after (`end`) the group. */
  dir?: 'start' | 'end';
  /** Text direction of the items. */
  itemDir?: 'rtl' | 'ltr';
  label?: ReactNode;
  /** Error message shown below the group. */
  error?: ReactNode;
}

interface RadioGroupInputProps {
  /** What the group's value becomes when this item is checked. */
  value: string;
  disabled?: boolean;
  /** @deprecated Has no effect. Set `required` on `RadioGroup` instead. */
  required?: boolean;
  label?: ReactNode;
}

export type RadioGroupItemProps = RadioGroupInputProps & HTMLAttributes<HTMLDivElement>;
