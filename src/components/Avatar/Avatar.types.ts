import type { Avatar as SdkAvatar } from '@ui-sdk/react/avatar';
import { ComponentProps } from 'react';

export type TextSize = 'md' | 'sm';

export interface AvatarProps extends Omit<
  ComponentProps<typeof SdkAvatar>,
  'className' | 'children'
> {
  className?: string;
  text: string;
  textSize?: TextSize;
  src?: string;
  srcSet?: string;
}
