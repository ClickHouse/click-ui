import { HTMLAttributes, ReactNode } from 'react';
import type { DropdownProps } from '@/components/Dropdown';
import type { HorizontalDirection } from '@/types';
import type { IconName } from '@/components/Icon';

export type ButtonType = 'primary' | 'secondary';

type MenuItem = {
  icon?: IconName;
  iconDir?: HorizontalDirection;
  label: ReactNode;
  type?: 'item';
  items?: never;
} & Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'>;

type MenuGroup = {
  icon?: never;
  iconDir?: never;
  label?: never;
  type: 'group';
  items: readonly (MenuItem | SubMenu)[];
};

type SubMenu = Omit<MenuItem, 'type' | 'items'> & {
  items: readonly (MenuGroup | MenuItem)[];
  type: 'sub-menu';
};

export type Menu = SubMenu | MenuGroup | MenuItem;

export interface SplitButtonProps
  extends
    Pick<DropdownProps, 'dir' | 'open' | 'defaultOpen' | 'onOpenChange' | 'modal'>,
    Omit<HTMLAttributes<HTMLButtonElement>, 'dir' | 'style'> {
  // TODO: The type prop ('primary' | 'secondary') shadows the native <button type="submit|reset|button"> attribute. Since type is destructured before ...props, consumers can never pass type="submit" for form submission. Consider renaming the visual variant prop to variant in the next major. This is a public API problem!
  /** The visual style variant of the button */
  type?: ButtonType;
  // TODO: A workaround to fix native prop shadowing by the `type` prop. Refactor in the next major update.
  /** Used for native button type attribute on the primary action button */
  htmlType?: React.ButtonHTMLAttributes<HTMLButtonElement>['type'];
  disabled?: boolean;
  fillWidth?: boolean;
  menu: readonly Menu[];
  side?: 'top' | 'bottom';
  icon?: IconName;
  iconDir?: HorizontalDirection;
  /** Accessible name of the button that opens the menu. Defaults to `More options`. */
  menuLabel?: string;
}
