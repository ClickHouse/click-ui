import { ComponentPropsWithoutRef } from 'react';
import { GapOptions } from '@/components/Container';

export type Size = 'none' | 'sm' | 'md' | 'lg';
export type Color = 'default' | 'link';

export type MarkAsCompletedFunctionType = (value: string) => void | Promise<void>;

interface MultiAccordionCommonProps {
  /** `MultiAccordion.Item` elements. */
  children: React.ReactNode;
  size?: Size;
  fillWidth?: boolean;
  /** Space between items. */
  gap?: GapOptions;
  /** Shows a border around each item. */
  showBorder?: boolean;
  /** Shows a completion check on each item. */
  showCheck?: boolean;
  /** Called with an item's `value` when its check is clicked. */
  markAsCompleted?: MarkAsCompletedFunctionType;
}

interface MultiAccordionRootProps extends Omit<
  ComponentPropsWithoutRef<'div'>,
  'children' | 'defaultValue' | 'dir'
> {
  /** Stops every item from opening or closing. */
  disabled?: boolean;
  dir?: 'ltr' | 'rtl';
  /** Only sets `data-orientation` on the root. Defaults to `vertical`. */
  orientation?: 'horizontal' | 'vertical';
}

export interface MultiAccordionSingleProps extends MultiAccordionRootProps {
  type: 'single';
  /** Open item, when controlled. An empty string closes every item. */
  value?: string;
  /** Item open at first, when uncontrolled. */
  defaultValue?: string;
  /** Called with the open item's value, or an empty string when it closes. */
  onValueChange?: (value: string) => void;
  /** Lets the open item close when pressed again. Defaults to `false`. */
  collapsible?: boolean;
}

export interface MultiAccordionMultipleProps extends MultiAccordionRootProps {
  type: 'multiple';
  /** Open items, when controlled. */
  value?: string[];
  /** Items open at first, when uncontrolled. */
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
}

export type MultiAccordionProps = MultiAccordionCommonProps &
  (MultiAccordionSingleProps | MultiAccordionMultipleProps);
