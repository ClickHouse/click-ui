import type { Switch as SdkSwitch } from '@ui-sdk/react/switch';
import { ComponentProps, ReactNode } from 'react';

export interface SwitchProps extends Omit<
  ComponentProps<typeof SdkSwitch>,
  'dir' | 'children'
> {
  checked: boolean;
  disabled?: boolean;
  orientation?: 'vertical' | 'horizontal';
  dir?: 'start' | 'end';
  label?: ReactNode;
}
