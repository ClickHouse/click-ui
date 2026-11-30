import type {
  Menu,
  MenuContent,
  MenuContextTrigger,
  MenuItem,
  MenuSub,
  MenuSubTrigger,
} from '@ui-sdk/react/menu';
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import type { HorizontalDirection } from '@/types';
import type { IconName } from '@/components/Icon/Icon.types';
import type {
  DismissHandlers,
  FocusHandlers,
  IgnoredPlacementProps,
} from '@/components/GenericMenu/popupCompat';

export interface ArrowProps {
  showArrow?: boolean;
}

// UI SDK parts take `className` and `style` as a value or a function of the
// part's state. Click UI merges its own classes in, so it takes the value only.
type StaticStyling<P> = Omit<P, 'className' | 'style' | 'children' | 'render'> & {
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

export interface ContextMenuProps extends Omit<ComponentProps<typeof Menu>, 'items'> {
  /** Reading direction of the menu. Defaults to the direction of the surrounding text. */
  dir?: 'ltr' | 'rtl';
}

export type ContextMenuSubProps = ComponentProps<typeof MenuSub>;

export type ContextMenuTriggerProps = StaticStyling<
  ComponentProps<typeof MenuContextTrigger>
>;

export interface ContextMenuSubTriggerProps extends StaticStyling<
  ComponentProps<typeof MenuSubTrigger>
> {
  icon?: IconName;
  iconDir?: HorizontalDirection;
}

type DeprecatedFields = {
  /** @deprecated The side field have been deprecated. See https://github.com/ClickHouse/click-ui/pull/756/files#diff-801534275d6fc19b60543371f1055838e7d60942fa4005c3ab1623293e10fb7fR24 */
  side?: string;
  /** @deprecated The align field have been deprecated. See https://github.com/ClickHouse/click-ui/pull/756/files#diff-801534275d6fc19b60543371f1055838e7d60942fa4005c3ab1623293e10fb7fR24 */
  align?: string;
};

export type ContextMenuContentProps = Omit<
  StaticStyling<ComponentProps<typeof MenuContent>>,
  'side' | 'align' | 'container'
> &
  DismissHandlers &
  FocusHandlers &
  IgnoredPlacementProps &
  ArrowProps &
  DeprecatedFields & {
    /** Renders a submenu's content. Use inside `ContextMenu.Sub`. */
    sub?: true;
    container?: HTMLElement | null;
    /** Keeps the closed menu in the DOM, hidden. */
    forceMount?: true;
    /** Accepted for compatibility with the Radix-based ContextMenu. Has no effect: arrow keys always wrap. */
    loop?: boolean;
  };

export interface ContextMenuItemProps extends Omit<
  StaticStyling<ComponentProps<typeof MenuItem>>,
  'label'
> {
  icon?: IconName;
  iconDir?: HorizontalDirection;
  type?: 'default' | 'danger';
  /** Text that typeahead matches, when the content is not plain text. */
  textValue?: string;
}
