import type {
  Menu,
  MenuContent,
  MenuItem,
  MenuSub,
  MenuSubTrigger,
  MenuTrigger,
} from '@ui-sdk/react/menu';
import type {
  ComponentProps,
  CSSProperties,
  HTMLAttributes,
  ReactElement,
  ReactNode,
} from 'react';
import type { HorizontalDirection } from '@/types';
import type { IconName } from '@/components/Icon/Icon.types';
import type { IconWrapperProps } from '@/components/IconWrapper/IconWrapper.types';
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
};

export interface DropdownProps extends Omit<ComponentProps<typeof Menu>, 'items'> {
  /** Reading direction of the menu. Defaults to the direction of the surrounding text. */
  dir?: 'ltr' | 'rtl';
}

export type DropdownSubProps = ComponentProps<typeof MenuSub>;

export interface DropdownTriggerProps
  extends
    HTMLAttributes<HTMLDivElement>,
    Pick<
      ComponentProps<typeof MenuTrigger>,
      'disabled' | 'focusableWhenDisabled' | 'payload' | 'shortcut' | 'controller'
    > {
  /** `false` renders a `button` around the wrapper element instead of making the wrapper the trigger. */
  asChild?: boolean;
  sub?: never;
}

export interface DropdownSubTriggerProps extends StaticStyling<
  ComponentProps<typeof MenuSubTrigger>
> {
  children?: ReactNode;
  sub: true;
  icon?: IconName;
  iconDir?: HorizontalDirection;
  /**
   * Positions the tooltip shown when the label is truncated. Defaults to
   * `side: 'right'` so the tooltip does not cover the items above it.
   */
  tooltipProps?: IconWrapperProps['tooltipProps'];
}

export interface DropdownContentProps
  extends
    Omit<StaticStyling<ComponentProps<typeof MenuContent>>, 'container'>,
    DismissHandlers,
    FocusHandlers,
    IgnoredPlacementProps,
    ArrowProps {
  children?: ReactNode;
  /** Renders a submenu's content. Use inside `Dropdown.Sub`. */
  sub?: true;
  container?: HTMLElement | null;
  /** Keeps the menu `8px` from the window's edges. Defaults to `true`. */
  responsivePositioning?: boolean;
  /** Keeps the closed menu in the DOM, hidden. */
  forceMount?: true;
  /** Accepted for compatibility with the Radix-based Dropdown. Has no effect: arrow keys always wrap. */
  loop?: boolean;
}

interface DropdownItemBaseProps extends Omit<
  StaticStyling<ComponentProps<typeof MenuItem>>,
  'label'
> {
  /** Icon to display in the menu item */
  icon?: IconName;
  /** The direction of the icon relative to the label */
  iconDir?: HorizontalDirection;
  /** The type of the menu item */
  type?: 'default' | 'danger';
  /** Text that typeahead matches, when the content is not plain text. */
  textValue?: string;
  /**
   * Positions the tooltip shown when the label is truncated. Defaults to
   * `side: 'right'` so the tooltip does not cover the items above it.
   */
  tooltipProps?: IconWrapperProps['tooltipProps'];
}

interface DropdownItemContentProps extends DropdownItemBaseProps {
  asChild?: false;
  children?: ReactNode;
}

interface DropdownItemAsChildProps extends DropdownItemBaseProps {
  /** Renders the single child element (for example an `<a>`) as the menu item, with the icon and label inside it. */
  asChild: true;
  children: ReactElement;
}

export type DropdownItemProps = DropdownItemContentProps | DropdownItemAsChildProps;
