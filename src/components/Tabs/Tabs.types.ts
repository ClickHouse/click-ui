import { ComponentPropsWithoutRef } from 'react';

export interface TabsProps extends Omit<
  ComponentPropsWithoutRef<'div'>,
  'defaultValue' | 'dir'
> {
  /** Selected tab, when controlled. */
  value?: string;
  /** Tab selected at first, when uncontrolled. Without it no tab is selected. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Defaults to `horizontal`. */
  orientation?: 'horizontal' | 'vertical';
  dir?: 'ltr' | 'rtl';
  /** `manual` waits for Enter or Space to select the focused tab. Defaults to `automatic`. */
  activationMode?: 'automatic' | 'manual';
  ariaLabel?: string;
  /** Renders the single child element as the root. The child must forward `ref` and props. */
  asChild?: boolean;
}

export interface TabsTriggersListProps extends ComponentPropsWithoutRef<'div'> {
  /** Renders the single child element as the list. The child must forward `ref` and props. */
  asChild?: boolean;
}

export interface TabsTriggerProps extends Omit<
  ComponentPropsWithoutRef<'button'>,
  'value'
> {
  /** Pairs the trigger with the content of the same value. */
  value: string;
  /** Renders the single child element as the tab. The child must forward `ref` and props. */
  asChild?: boolean;
}

export interface FullWidthTabsTriggerProps extends TabsTriggerProps {
  /** Fixed CSS width. Without it the trigger stretches. */
  width?: string;
}

export interface TabsContentProps extends ComponentPropsWithoutRef<'div'> {
  /** Value of the trigger this content belongs to. */
  value: string;
  /** Keeps the content in the page, hidden, while its tab is not selected. */
  forceMount?: true;
  /** Renders the single child element as the panel. The child must forward `ref` and props. */
  asChild?: boolean;
}
