import type {
  CheckboxCheckedChangeReason,
  CheckedState,
  Checkbox as SdkCheckbox,
} from '@ui-sdk/react/checkbox';
import { ComponentProps, ReactNode } from 'react';

export type { CheckedState };

export type CheckboxVariants =
  'default' | 'var1' | 'var2' | 'var3' | 'var4' | 'var5' | 'var6' | 'var7';

type SdkCheckboxProps = ComponentProps<typeof SdkCheckbox>;

/** Second argument of `onCheckedChange`: why the state changed, and `cancel()`. */
export type CheckboxChangeDetails = Parameters<
  NonNullable<SdkCheckboxProps['onCheckedChange']>
>[1];

export type { CheckboxCheckedChangeReason };

export interface CheckboxProps extends Omit<
  SdkCheckboxProps,
  'dir' | 'children' | 'className' | 'onCheckedChange'
> {
  className?: string;
  label?: ReactNode;
  orientation?: 'vertical' | 'horizontal';
  variant?: CheckboxVariants;
  dir?: 'start' | 'end';
  // Method signature on purpose: handlers typed `(checked: boolean) => void`
  // stay assignable, as they were before.
  onCheckedChange?(checked: CheckedState, details: CheckboxChangeDetails): void;
}
