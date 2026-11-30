import type {
  DialogFinalFocus,
  DialogInitialFocus,
  DialogOpenChangeDetails,
} from '@ui-sdk/react/dialog';
import { ComponentPropsWithoutRef, ReactNode } from 'react';

export interface DialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  /** `details.reason` says what asked for the change, such as `escape-key`. */
  onOpenChange?: (open: boolean, details: DialogOpenChangeDetails) => void;
  /**
   * Defaults to `true`: the page behind is inert and focus stays inside.
   * `false` leaves the page usable: Escape and a press outside still close the
   * dialog, but moving focus out of it (with Tab, for example) does not.
   */
  modal?: boolean;
  children: ReactNode;
}

export interface DialogTriggerProps extends ComponentPropsWithoutRef<'button'> {
  children: ReactNode;
  /** Use the single child element as the trigger instead of wrapping it in a `button`. */
  asChild?: boolean;
}

export interface DialogContentProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode;
  description?: string;
  showClose?: boolean;
  /** Keeps the content in the page, hidden, while the dialog is closed. */
  forceMount?: true;
  /** Element to render the dialog into. By default it renders in place, in the top layer. */
  container?: HTMLElement | null;
  onClose?: () => void;
  showOverlay?: boolean;
  reducePadding?: boolean;
  /** Where focus goes when the dialog opens. Defaults to its first focusable element. */
  initialFocus?: DialogInitialFocus;
  /** Where focus goes when the dialog closes. Defaults to the trigger. */
  finalFocus?: DialogFinalFocus;
  /** Runs when Escape asks to close the dialog. `preventDefault()` keeps it open. */
  onEscapeKeyDown?: (event: KeyboardEvent) => void;
  /**
   * Runs when a press outside asks to close the dialog. `preventDefault()` keeps
   * it open. `event.target` is the element that was pressed.
   */
  onPointerDownOutside?: (event: CustomEvent) => void;
  /**
   * Runs after `onPointerDownOutside`, for a press outside only: focus moving
   * out does not call it. `preventDefault()` keeps the dialog open.
   * `event.target` is the element that was pressed.
   */
  onInteractOutside?: (event: CustomEvent) => void;
  /**
   * Accepted for compatibility with the Radix-based Dialog. Never called: focus
   * leaving a non-modal dialog no longer closes it.
   */
  onFocusOutside?: (event: CustomEvent) => void;
  /** Runs before focus moves into the dialog. `preventDefault()` keeps focus where the handler left it. */
  onOpenAutoFocus?: (event: Event) => void;
  /**
   * Runs before focus leaves the closing dialog. `preventDefault()` stops focus
   * returning to the trigger: it stays where the handler moved it, or goes
   * nowhere when the handler did not move it.
   */
  onCloseAutoFocus?: (event: Event) => void;
  /** Accepted for compatibility with the Radix-based Dialog. Has no effect. */
  asChild?: boolean;
}
