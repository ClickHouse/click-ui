import type {
  Popover as SdkPopover,
  PopoverContent as SdkPopoverContent,
  PopoverTrigger as SdkPopoverTrigger,
} from '@ui-sdk/react/popover';
import type {
  ButtonHTMLAttributes,
  ComponentProps,
  CSSProperties,
  ReactNode,
  Ref,
} from 'react';
import type {
  DismissHandlers,
  FocusHandlers,
  IgnoredPlacementProps,
} from '@/components/GenericMenu/popupCompat';

export type PopoverProps = ComponentProps<typeof SdkPopover>;

export interface PopoverTriggerProps
  extends
    ButtonHTMLAttributes<HTMLButtonElement>,
    Pick<
      ComponentProps<typeof SdkPopoverTrigger>,
      'focusableWhenDisabled' | 'payload' | 'shortcut' | 'controller'
    > {
  /** Element the popover is positioned against instead of the trigger. It must forward `ref`. */
  anchor?: ReactNode;
  /**
   * Use the single child element as the trigger instead of wrapping it in a
   * `div`. The child must be focusable and forward `ref` and props.
   */
  asChild?: boolean;
  ref?: Ref<HTMLElement>;
}

export interface PopoverContentProps
  extends
    Omit<
      ComponentProps<typeof SdkPopoverContent>,
      'container' | 'className' | 'style' | 'children' | 'render'
    >,
    DismissHandlers,
    FocusHandlers,
    IgnoredPlacementProps {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Whether to show an arrow pointing to the trigger element */
  showArrow?: boolean;
  /** Whether to show a close button in the popover */
  showClose?: boolean;
  /** Keeps the closed popover in the DOM, hidden. */
  forceMount?: true;
  /** Custom container element for the popover */
  container?: HTMLElement | null;
  /**
   * Runs before focus moves into the popover. `event.preventDefault()` leaves
   * focus where it is.
   */
  onOpenAutoFocus?: (event: Event) => void;
}
