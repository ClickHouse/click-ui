import type { Separator as SdkSeparator } from '@ui-sdk/react/separator';
import { ComponentProps } from 'react';

export interface SeparatorProps extends Omit<
  ComponentProps<typeof SdkSeparator>,
  'className'
> {
  className?: string;
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
}
