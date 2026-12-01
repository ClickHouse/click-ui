import { HTMLAttributes, ReactNode } from 'react';
import type { ButtonProps } from '@/components/Button/Button.types';

export interface ToastContextProps {
  createToast: (toast: ToastProps, align?: ToastAlignment) => void;
}

export type ToastAlignment = 'start' | 'end';
export type ToastType = 'danger' | 'warning' | 'default' | 'success';

/** The event the Radix-based Toast passed to its swipe handlers. */
export type ToastSwipeEvent = CustomEvent<{
  originalEvent: PointerEvent;
  delta: { x: number; y: number };
}>;

export interface ToastProps extends Omit<HTMLAttributes<HTMLLIElement>, 'title' | 'id'> {
  /** Creating a toast with the id of one still showing updates it in place. Also the `id` of the toast element. */
  id?: string;
  type?: ToastType;
  /** Screen readers announce `foreground` (the default) at once and `background` at the next pause. */
  toastType?: 'foreground' | 'background';
  title: string;
  description?: ReactNode;
  /** Milliseconds before it closes; `Infinity` keeps it until dismissed. Defaults to the provider's `duration`. */
  duration?: number;
  /** Each action closes the toast when pressed. `altText` is only used as the list key. */
  actions?: readonly (ButtonProps & { altText: string })[];
  align?: ToastAlignment;
  /** Called with `false` when the user, an action or the timer closes the toast. */
  onOpenChange?: (open: boolean) => void;
  /** @deprecated Mount and unmount `Toast` instead. `false` hides a rendered `Toast`; `createToast` ignores it. */
  open?: boolean;
  /** @deprecated Accepted for compatibility with the Radix-based Toast. Has no effect. */
  defaultOpen?: boolean;
  /** @deprecated Accepted for compatibility with the Radix-based Toast. Has no effect. */
  forceMount?: true;
  /** @deprecated Accepted for compatibility with the Radix-based Toast. Has no effect. */
  onPause?: () => void;
  /** @deprecated Accepted for compatibility with the Radix-based Toast. Has no effect. */
  onResume?: () => void;
  /** @deprecated Accepted for compatibility with the Radix-based Toast. Has no effect. */
  onSwipeStart?: (event: ToastSwipeEvent) => void;
  /** @deprecated Accepted for compatibility with the Radix-based Toast. Has no effect. */
  onSwipeMove?: (event: ToastSwipeEvent) => void;
  /** @deprecated Accepted for compatibility with the Radix-based Toast. Has no effect. */
  onSwipeEnd?: (event: ToastSwipeEvent) => void;
  /** @deprecated Accepted for compatibility with the Radix-based Toast. Has no effect. */
  onSwipeCancel?: (event: ToastSwipeEvent) => void;
  /** @deprecated Accepted for compatibility with the Radix-based Toast. Has no effect: use `onOpenChange`. */
  onEscapeKeyDown?: (event: KeyboardEvent) => void;
}

/** Props of the `Toast` component. `createToast` takes `ToastProps`. */
export interface ToastComponentProps extends ToastProps {
  /** Called with `false` when the toast closes. Same as `onOpenChange`. */
  onClose?: (open: boolean) => void;
}

export interface ToastProviderProps {
  children?: ReactNode;
  /** Bottom corner the toasts sit in; follows the writing direction. Defaults to `end`. */
  align?: ToastAlignment;
  /** Milliseconds a toast shows unless it sets its own. Defaults to `5000`. */
  duration?: number;
  /** Accessible name of the toast region. Defaults to `Notifications`. */
  label?: string;
  /**
   * @deprecated No effect. Toasts swipe down or toward the edge they are aligned to.
   */
  swipeDirection?: 'right' | 'left' | 'up' | 'down';
  /**
   * @deprecated No effect. The swipe distance is fixed.
   */
  swipeThreshold?: number;
}
