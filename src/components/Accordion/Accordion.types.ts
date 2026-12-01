import { ComponentPropsWithoutRef, ReactNode } from 'react';
import type { AssetSize } from '@/types';
import type { IconName } from '@/components/Icon';

export type Size = 'sm' | 'md' | 'lg';
export type Gap = 'sm' | 'md' | 'lg';
export type Color = 'default' | 'link';

interface SizeProp {
  size?: Size;
}

export interface AccordionProps
  extends
    SizeProp,
    Omit<ComponentPropsWithoutRef<'div'>, 'title' | 'defaultValue' | 'dir'> {
  /** `item` when open, an empty string when closed. Pass it to control the accordion. */
  value?: string;
  /** Pass `item` to start open, when uncontrolled. */
  defaultValue?: string;
  /** Called with `item` when the accordion opens and an empty string when it closes. */
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  dir?: 'ltr' | 'rtl';
  /** Only sets `data-orientation` on the root. Defaults to `vertical`. */
  orientation?: 'horizontal' | 'vertical';
  title: ReactNode;
  color?: Color;
  icon?: IconName;
  iconSize?: AssetSize;
  gap?: Gap;
  children: React.ReactNode;
  fillWidth?: boolean;
}
