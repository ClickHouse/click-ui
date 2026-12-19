import { HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from 'react';
import type { HorizontalDirection } from '@/types';
import type { ImageName } from '@/components/Icon/Icon.types';
import { PopoverProps } from '@radix-ui/react-popover';

export interface NoAvailableOptionsFactoryProps {
  search: string;
  close: () => void;
}

declare type DivProps = HTMLAttributes<HTMLDivElement>;

interface SelectItemComponentProps extends Omit<
  DivProps,
  'disabled' | 'onSelect' | 'value' | 'children'
> {
  separator?: boolean;
  disabled?: boolean;
  onSelect?: (
    value: string,
    type?: SelectionType,
    evt?: KeyboardEvent<HTMLElement> | MouseEvent<HTMLElement>
  ) => void;
  value: string;
  icon?: ImageName;
  iconDir?: HorizontalDirection;
}

type SelectItemChildren = {
  children: ReactNode;
  label?: never;
  description?: never;
};

type SelectItemLabel = {
  children?: never;
  label: ReactNode;
  description?: ReactNode;
};

export type SelectItemProps = SelectItemComponentProps &
  (SelectItemChildren | SelectItemLabel);
export interface SelectGroupProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'heading'
> {
  heading: ReactNode;
  value?: never;
  onSelect?: never;
}
export interface SelectOptionItem extends Omit<
  SelectItemProps,
  'children' | 'label' | 'description'
> {
  heading?: never;
  label: ReactNode;
  description?: ReactNode;
  [key: `data-${string}`]: string;
}

export interface SelectGroupOptionItem extends Omit<
  SelectGroupProps,
  'children' | 'label' | 'description'
> {
  options: readonly SelectOptionItem[];
  label?: never;
  [key: `data-${string}`]: string;
}

export type SelectOptionListItem = SelectGroupOptionItem | SelectOptionItem;

type SelectOptionType = {
  options: readonly SelectOptionListItem[];
  children?: never;
};

type SelectChildrenType = {
  children: ReactNode;
  options?: never;
};

export type SelectionType = 'custom' | 'default';

interface InternalSelectProps
  extends
    PopoverProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'dir' | 'onSelect' | 'children'> {
  onChange: (selectedValues: string[]) => void;
  onOpenChange: (open: boolean) => void;
  onSelect: (
    value: string,
    type?: SelectionType,
    evt?: KeyboardEvent<HTMLElement> | MouseEvent<HTMLElement>
  ) => void;
  open: boolean;
  value: readonly string[];
  allowCreateOption?: boolean;
  checkbox?: boolean;
  container?: HTMLElement;
  customText?: string;
  dir?: 'start' | 'end';
  disabled?: boolean;
  error?: ReactNode;
  form?: string;
  itemCharacterLimit?: string;
  label?: ReactNode;
  maxHeight?: string;
  multiple?: boolean;
  name?: string;
  /**
   * Controls rendering when no options are available.
   * - false: renders nothing
   * - true: renders default message 'No Options found' with search term if present
   * - ({ search: string, onClose: () => void }) => ReactNode: renders the returned node allowing dynamic content based on current search string
   */
  noAvailableOptions?: boolean | ((props: NoAvailableOptionsFactoryProps) => ReactNode);
  orientation?: 'horizontal' | 'vertical';
  placeholder?: string;
  selectLabel?: string;
  showSearch?: boolean;
  /**
   * Called with the search text whenever it changes, including when it's cleared or reset on close.
   * Use it to load more options as the user types. Options added during a search show up when they match.
   */
  onSearchChange?: (search: string) => void;
  sortable?: boolean;
  triggerProps?: HTMLAttributes<HTMLButtonElement>;
  useFullWidthItems?: boolean;
}

export type SelectOptionProp = SelectOptionType | SelectChildrenType;

export type SelectContainerProps = SelectOptionProp & InternalSelectProps;

export interface BaseMultiSelectProps extends Omit<
  SelectContainerProps,
  'onChange' | 'value' | 'open' | 'onOpenChange' | 'onSelect'
> {
  defaultValue?: readonly string[];
  onSelect?: (
    value: string[],
    type?: SelectionType,
    evt?: KeyboardEvent<HTMLElement> | MouseEvent<HTMLElement>
  ) => void;
  value?: readonly string[];
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}
