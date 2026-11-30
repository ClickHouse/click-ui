import type { DialogController, DialogOpenChangeDetails } from '@ui-sdk/react/dialog';
import { mergeProps } from '@ui-sdk/react/primitive';
import {
  cloneElement,
  createContext,
  ReactElement,
  RefObject,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
} from 'react';
import {
  closeFocusTarget,
  dismissalPrevented,
  OutsideEvent,
} from '@/components/GenericMenu/popupCompat';

/**
 * Dismissal callbacks that Radix exposed on the content part. UI SDK reports
 * dismissals on the root, so the content registers them here for the root's
 * `onOpenChange` to consult.
 */
export interface DialogDismissHandlers {
  /** `false` keeps the dialog open when a press lands outside it. */
  closeOnOutsidePress?: boolean;
  onEscapeKeyDown?: (event: KeyboardEvent) => void;
  onPointerDownOutside?: (event: OutsideEvent) => void;
  onInteractOutside?: (event: OutsideEvent) => void;
}

export interface DialogCompatContextValue {
  modal: boolean;
  dismissHandlers: RefObject<DialogDismissHandlers>;
  /** Closes the dialog from the document-level Escape listener of a non-modal dialog. */
  controller: DialogController;
}

export const DialogCompatContext = createContext<DialogCompatContextValue | null>(null);

/** Whether the dialog's root is modal. Backdrops only render for a modal dialog. */
export const useDialogModal = (): boolean =>
  useContext(DialogCompatContext)?.modal ?? true;

export const useDialogDismissHandlers = (handlers: DialogDismissHandlers): void => {
  const context = useContext(DialogCompatContext);
  useLayoutEffect(() => {
    if (context) {
      context.dismissHandlers.current = handlers;
    }
  });
};

/**
 * Runs the Radix-style dismissal callbacks for a close request. Returns
 * `false` when one of them called `preventDefault()`, so the close is
 * cancelled.
 */
export const allowsDismissal = (
  details: DialogOpenChangeDetails,
  handlers: DialogDismissHandlers
): boolean =>
  !dismissalPrevented(
    {
      onEscapeKeyDown: handlers.onEscapeKeyDown,
      onPointerDownOutside: handlers.onPointerDownOutside,
      onInteractOutside: event => {
        if (handlers.closeOnOutsidePress === false) {
          event.preventDefault();
        }
        handlers.onInteractOutside?.(event);
      },
    },
    details
  );

// Open non-modal dialogs that listen for Escape, in the order they opened.
const escapeListeners: DialogController[] = [];

/**
 * Render inside the content of a dialog. While a non-modal dialog is open,
 * Escape closes it wherever focus is, as it did with Radix: UI SDK only
 * handles Escape for a non-modal dialog while focus is inside it. A key that
 * UI SDK or anything else already handled (an open menu or select, or this
 * dialog with focus inside) arrives with its default prevented and is ignored.
 */
export const DialogEscapeListener = (): null => {
  const context = useContext(DialogCompatContext);
  const controller = context?.controller;
  const listens = context?.modal === false;

  useEffect(() => {
    if (!controller || !listens) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented || event.isComposing) {
        return;
      }
      // One Escape closes one dialog: the one that opened last.
      const top = escapeListeners.findLast(listener => listener.isOpen());
      if (top === controller && controller.close({ reason: 'escape-key', event })) {
        event.preventDefault();
      }
    };
    escapeListeners.push(controller);
    // On `window`, so it runs after UI SDK's own listener on the document.
    window.addEventListener('keydown', onKeyDown);
    return () => {
      escapeListeners.splice(escapeListeners.indexOf(controller), 1);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [controller, listens]);

  return null;
};

const TABBABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

const activeHTMLElement = (): HTMLElement | null =>
  document.activeElement instanceof HTMLElement ? document.activeElement : null;

interface FocusHandlers {
  onOpenAutoFocus?: (event: Event) => void;
  onCloseAutoFocus?: (event: Event) => void;
}

interface FocusProps {
  initialFocus?: () => HTMLElement | null;
  finalFocus?: () => HTMLElement | null;
}

/**
 * Maps Radix `onOpenAutoFocus` and `onCloseAutoFocus` onto UI SDK's
 * `initialFocus` and `finalFocus`. A handler that calls `preventDefault()`
 * keeps focus where the handler left it, and stops it returning to the trigger.
 */
export const useDialogFocusProps = (
  contentRef: RefObject<HTMLElement | null>,
  { onOpenAutoFocus, onCloseAutoFocus }: FocusHandlers
): FocusProps => {
  const handlers = useRef<FocusHandlers>({});
  useLayoutEffect(() => {
    handlers.current = { onOpenAutoFocus, onCloseAutoFocus };
  });
  const hasOpen = !!onOpenAutoFocus;
  const hasClose = !!onCloseAutoFocus;

  return useMemo(() => {
    const props: FocusProps = {};
    if (hasOpen) {
      props.initialFocus = () => {
        const event = new Event('focusScope.autoFocusOnMount', { cancelable: true });
        handlers.current.onOpenAutoFocus?.(event);
        if (event.defaultPrevented) {
          return activeHTMLElement();
        }
        // Null falls back to the content element itself.
        return contentRef.current?.querySelector<HTMLElement>(TABBABLE_SELECTOR) ?? null;
      };
    }
    if (hasClose) {
      props.finalFocus = () => {
        const onClose = handlers.current.onCloseAutoFocus;
        // Null falls back to the trigger.
        return (onClose && closeFocusTarget(onClose)) ?? null;
      };
    }
    return props;
  }, [contentRef, hasOpen, hasClose]);
};

type PartRenderProps = Record<string, unknown>;

/**
 * UI SDK's `render` counterpart of Radix `asChild`: the part's props are merged
 * into `child`, whose own props win. UI SDK assumes a native button, so `type`
 * is kept off other elements and components (Button's `type` is its variant).
 * `omit` drops further part props the child must not receive.
 */
export const renderAsChild =
  (child: ReactElement<PartRenderProps>, omit: readonly string[] = []) =>
  ({ type, ...partProps }: PartRenderProps): ReactElement => {
    const props: PartRenderProps =
      child.type === 'button' ? { type, ...partProps } : { ...partProps };
    omit.forEach(name => {
      delete props[name];
    });
    return cloneElement(child, mergeProps(props, child.props));
  };
