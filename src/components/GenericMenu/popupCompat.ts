import {
  createContext,
  createElement,
  ReactNode,
  RefObject,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
} from 'react';

/**
 * Compatibility layer for the dismissal and focus callbacks that Click UI
 * popups took from Radix. UI SDK reports dismissals on the root's
 * `onOpenChange` (`details.reason`, `details.cancel()`); these helpers route
 * them to the callbacks that Click UI accepts on the content part.
 */

/** Event passed to `onPointerDownOutside`, `onFocusOutside` and `onInteractOutside`. */
export type OutsideEvent = CustomEvent<{ originalEvent: Event | undefined }>;

export interface DismissHandlers {
  /** Runs when Escape is about to close the popup. `event.preventDefault()` keeps it open. */
  onEscapeKeyDown?: (event: KeyboardEvent) => void;
  /** Runs when a press outside is about to close the popup. `event.preventDefault()` keeps it open. */
  onPointerDownOutside?: (event: OutsideEvent) => void;
  /** Runs when focus leaving is about to close the popup. `event.preventDefault()` keeps it open. */
  onFocusOutside?: (event: OutsideEvent) => void;
  /** Runs for an outside press and for focus leaving. `event.preventDefault()` keeps the popup open. */
  onInteractOutside?: (event: OutsideEvent) => void;
}

/** Radix placement props that UI SDK has no equivalent for. */
export interface IgnoredPlacementProps {
  /** Accepted for compatibility with the Radix-based component. Has no effect: the popup always flips and shifts to stay in view. */
  avoidCollisions?: boolean;
  /** Accepted for compatibility with the Radix-based component. Has no effect. */
  sticky?: 'partial' | 'always';
  /** Accepted for compatibility with the Radix-based component. Has no effect: the popup closes when its anchor stops rendering. */
  hideWhenDetached?: boolean;
}

/** Height of a popup's arrow in pixels. Add it to `sideOffset` when the arrow shows. */
export const POPUP_ARROW_HEIGHT = 10;

/** Drops the Radix props that UI SDK has no equivalent for, so they do not reach the DOM. */
export const withoutIgnoredProps = <P extends IgnoredPlacementProps & { loop?: boolean }>(
  props: P
): Omit<P, keyof IgnoredPlacementProps | 'loop'> => {
  const rest = { ...props };
  delete rest.avoidCollisions;
  delete rest.sticky;
  delete rest.hideWhenDetached;
  delete rest.loop;
  return rest;
};

export interface FocusHandlers {
  /**
   * Runs when the popup closes with focus inside it. `event.preventDefault()`
   * stops focus returning to the trigger: it stays where the handler moved it,
   * or goes nowhere when the handler did not move it.
   */
  onCloseAutoFocus?: (event: Event) => void;
}

interface OpenChangeDetails {
  reason: string;
  event?: Event;
  cancel: () => void;
}

/** Reading direction set on a popup root's `dir` prop, for its content part. */
export const PopupDirContext = createContext<'ltr' | 'rtl' | undefined>(undefined);

const DismissHandlersContext = createContext<RefObject<DismissHandlers> | null>(null);

/** Runs a handler with the event's `target` set to the element the original event hit. */
const deliver = <E extends Event>(
  handler: ((event: E) => void) | undefined,
  event: E,
  target: EventTarget | null | undefined
) => {
  if (!handler) {
    return;
  }
  if (target instanceof Node && target.isConnected) {
    const listener = (delivered: Event) => handler(delivered as E);
    target.addEventListener(event.type, listener, { once: true });
    target.dispatchEvent(event);
    target.removeEventListener(event.type, listener);
    return;
  }
  handler(event);
};

/**
 * Runs `onEscapeKeyDown` with the key event that asked to close. UI SDK has
 * already called `preventDefault()` on it, so the event reports
 * `defaultPrevented` as `false` while the handler runs and only the handler's
 * own `preventDefault()` counts. Returns `true` when the handler called it.
 */
const runEscapeHandler = (
  handler: (event: KeyboardEvent) => void,
  event: KeyboardEvent
): boolean => {
  let prevented = false;
  const preventDefault = event.preventDefault.bind(event);
  Object.defineProperty(event, 'defaultPrevented', {
    configurable: true,
    get: () => prevented,
  });
  event.preventDefault = () => {
    prevented = true;
    preventDefault();
  };
  try {
    handler(event);
  } finally {
    Reflect.deleteProperty(event, 'preventDefault');
    Reflect.deleteProperty(event, 'defaultPrevented');
  }
  return prevented;
};

/**
 * Runs the Radix-style dismissal callbacks for a close request. Returns `true`
 * when one of them called `preventDefault()`, so the close must be cancelled.
 */
export const dismissalPrevented = (
  handlers: DismissHandlers,
  { reason, event }: Pick<OpenChangeDetails, 'reason' | 'event'>
): boolean => {
  if (reason === 'escape-key') {
    if (!handlers.onEscapeKeyDown) {
      return false;
    }
    if (!(event instanceof KeyboardEvent)) {
      // A close asked for from code, with no key event behind it.
      const escape = new KeyboardEvent('keydown', { key: 'Escape', cancelable: true });
      handlers.onEscapeKeyDown(escape);
      return escape.defaultPrevented;
    }
    // UI SDK also reports a submenu closed with ArrowLeft as `escape-key`.
    return event.key === 'Escape' && runEscapeHandler(handlers.onEscapeKeyDown, event);
  }
  if (reason !== 'outside-press' && reason !== 'focus-out') {
    return false;
  }
  const isPress = reason === 'outside-press';
  const outside = (type: string): OutsideEvent =>
    new CustomEvent(type, { cancelable: true, detail: { originalEvent: event } });
  // The element outside: where the press landed or where focus went. A blur
  // reports the element inside as its target and the one outside as related.
  const leftFrom =
    event instanceof FocusEvent && (event.type === 'focusout' || event.type === 'blur');
  const target = leftFrom ? event.relatedTarget : event?.target;

  const specific = outside(
    isPress ? 'dismissableLayer.pointerDownOutside' : 'dismissableLayer.focusOutside'
  );
  deliver(
    isPress ? handlers.onPointerDownOutside : handlers.onFocusOutside,
    specific,
    target
  );
  const interact = outside('dismissableLayer.interactOutside');
  deliver(handlers.onInteractOutside, interact, target);

  return specific.defaultPrevented || interact.defaultPrevented;
};

/**
 * For a popup root. Returns the `onOpenChange` to give UI SDK and a provider
 * that lets the content part register its dismissal callbacks.
 */
export const useDismissHandlersRoot = <D extends OpenChangeDetails>(
  onOpenChange: ((open: boolean, details: D) => void) | undefined
) => {
  const handlersRef = useRef<DismissHandlers>({});

  const handleOpenChange = useCallback(
    (open: boolean, details: D) => {
      if (!open && dismissalPrevented(handlersRef.current, details)) {
        details.cancel();
        return;
      }
      onOpenChange?.(open, details);
    },
    [onOpenChange]
  );

  const provide = useCallback(
    (children: ReactNode) =>
      createElement(DismissHandlersContext.Provider, { value: handlersRef }, children),
    []
  );

  return { handleOpenChange, provide };
};

/** For a popup content part: registers its dismissal callbacks with the root. */
export const useDismissHandlers = ({
  onEscapeKeyDown,
  onPointerDownOutside,
  onFocusOutside,
  onInteractOutside,
}: DismissHandlers) => {
  const handlersRef = useContext(DismissHandlersContext);

  useLayoutEffect(() => {
    if (!handlersRef) {
      return;
    }
    handlersRef.current = {
      onEscapeKeyDown,
      onPointerDownOutside,
      onFocusOutside,
      onInteractOutside,
    };
    return () => {
      handlersRef.current = {};
    };
  }, [
    handlersRef,
    onEscapeKeyDown,
    onPointerDownOutside,
    onFocusOutside,
    onInteractOutside,
  ]);
};

/**
 * For a menu item. Radix clicked the item that the keyboard activated, so its
 * `onClick` ran for every activation; UI SDK only selects it. This clicks the
 * item when something other than a click selects it (Enter, Space, or a press
 * dragged from the trigger and released on the item), before `onSelect` runs.
 * A link item is left alone: UI SDK clicks it itself.
 */
export const useItemClick = <R>(onSelect: ((event: Event) => R) | undefined) => {
  const itemRef = useRef<HTMLElement | null>(null);
  const clicking = useRef(false);

  const handleSelect = useCallback(
    (event: Event): R | undefined => {
      if (clicking.current) {
        // The click below reached UI SDK, which would select the item again.
        event.preventDefault();
        return undefined;
      }
      const item = itemRef.current;
      if (item && event.type !== 'click' && !item.matches('a[href]')) {
        clicking.current = true;
        try {
          item.click();
        } finally {
          clicking.current = false;
        }
      }
      return onSelect?.(event);
    },
    [onSelect]
  );

  return { itemRef, handleSelect };
};

type FocusTarget = () => HTMLElement | undefined;

const activeElement = (): HTMLElement | undefined =>
  document.activeElement instanceof HTMLElement ? document.activeElement : undefined;

/**
 * Runs `onCloseAutoFocus` and returns where UI SDK should send focus:
 * `undefined` for its default (the trigger), or an element.
 *
 * UI SDK reads `finalFocus` before it calls the function, so the function
 * cannot answer `"none"`. When the handler prevents the default and leaves
 * focus alone, focus is dropped from the closing popup and the document body is
 * returned: UI SDK accepts it as the target and moves focus nowhere, which is
 * where Radix left focus once the popup unmounted.
 */
export const closeFocusTarget = (
  onCloseAutoFocus: (event: Event) => void
): HTMLElement | undefined => {
  const before = activeElement();
  const event = new Event('focusScope.autoFocusOnUnmount', { cancelable: true });
  onCloseAutoFocus(event);
  if (!event.defaultPrevented) {
    return undefined;
  }
  const after = activeElement();
  if (after && after !== before && after !== document.body) {
    // The handler moved focus itself.
    return after;
  }
  after?.blur();
  return document.body;
};

/** Maps `onCloseAutoFocus` to a UI SDK `finalFocus` function. */
export const useFinalFocus = (
  onCloseAutoFocus: FocusHandlers['onCloseAutoFocus']
): FocusTarget | undefined =>
  useMemo(
    () => (onCloseAutoFocus ? () => closeFocusTarget(onCloseAutoFocus) : undefined),
    [onCloseAutoFocus]
  );

const TABBABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Maps `onOpenAutoFocus` to a UI SDK `initialFocus` function. */
export const useInitialFocus = (
  onOpenAutoFocus: ((event: Event) => void) | undefined,
  contentRef: RefObject<HTMLElement | null>
): FocusTarget | undefined =>
  useMemo(() => {
    if (!onOpenAutoFocus) {
      return undefined;
    }
    return () => {
      const event = new Event('focusScope.autoFocusOnMount', { cancelable: true });
      onOpenAutoFocus(event);
      if (event.defaultPrevented) {
        return activeElement();
      }
      // `undefined` focuses the content itself.
      return contentRef.current?.querySelector<HTMLElement>(TABBABLE) ?? undefined;
    };
  }, [onOpenAutoFocus, contentRef]);
