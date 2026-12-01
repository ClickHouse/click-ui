import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import type { ReactNode } from 'react';
import {
  Toast as SdkToast,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
  createToaster,
} from '@ui-sdk/react/toast';
import type { ToastType as SdkToastType } from '@ui-sdk/react/toast';
import { mergeProps } from '@ui-sdk/react/primitive';
import { cn, cva } from '@/lib/cva';
import { toastsEventEmitter } from './toastEmitter';
import { Icon, type IconName, type IconProps } from '@/components/Icon';
import { IconButton } from '@/components/IconButton';
import { Button } from '@/components/Button';
import {
  ToastComponentProps,
  ToastContextProps,
  ToastProps,
  ToastProviderProps,
  ToastAlignment,
  ToastType,
} from './Toast.types';
import styles from './Toast.module.css';

export const ToastContext = createContext<ToastContextProps>({
  createToast: () => null,
});

const toastIconVariants = cva(styles.toast__icon, {
  variants: {
    type: {
      default: styles['toast__icon_type_default'],
      success: styles['toast__icon_type_success'],
      warning: styles['toast__icon_type_warning'],
      danger: styles['toast__icon_type_danger'],
    },
  },
  defaultVariants: {
    type: 'default',
  },
});

// Lazy wrapper to avoid circular dependency issues at module load time
const ToastIcon = ({
  $type = 'default',
  className,
  ...props
}: IconProps & { $type?: ToastType }) => (
  <Icon
    {...props}
    className={cn(toastIconVariants({ type: $type }), className)}
  />
);

const SDK_TYPES: Record<ToastType, SdkToastType> = {
  default: 'default',
  success: 'success',
  warning: 'warning',
  danger: 'error',
};

const DEFAULT_DURATION = 5000;

/** The props of a rendered `Toast`, which its item in the region follows. */
interface ToastSource {
  get: () => ToastProps;
  subscribe: (listener: () => void) => () => void;
}

interface ToastQueue {
  /** Queues a toast, or updates the one with the same id. `source` keeps its item in step with a rendered `Toast`. */
  show: (toast: ToastProps, align: ToastAlignment, source?: ToastSource) => void;
  /** Closes a toast without calling its `onOpenChange`. */
  remove: (id: string) => void;
}

const ToastQueueContext = createContext<ToastQueue | null>(null);

/** What the provider stores with a queued toast. */
interface ToastData {
  toast: ToastProps;
  source?: ToastSource;
}

/**
 * One toast in the region of a `ToastProvider`, which owns its timer,
 * announcement and dismissal.
 */
const ToastItem = ({
  type,
  title,
  description,
  actions = [],
  className,
  /* eslint-disable @typescript-eslint/no-unused-vars, @typescript-eslint/no-deprecated -- read by the provider when it queues the toast, or without effect; kept off the <li> */
  toastType: _toastType,
  duration: _duration,
  align: _align,
  onOpenChange: _onOpenChange,
  open: _open,
  defaultOpen: _defaultOpen,
  forceMount: _forceMount,
  onPause: _onPause,
  onResume: _onResume,
  onSwipeStart: _onSwipeStart,
  onSwipeMove: _onSwipeMove,
  onSwipeEnd: _onSwipeEnd,
  onSwipeCancel: _onSwipeCancel,
  onEscapeKeyDown: _onEscapeKeyDown,
  /* eslint-enable @typescript-eslint/no-unused-vars, @typescript-eslint/no-deprecated */
  ...props
}: ToastProps) => {
  let iconName = '';
  if (type === 'default') {
    iconName = 'info-in-circle';
  } else if (type === 'success') {
    iconName = 'check';
  } else if (type && ['danger', 'warning'].includes(type)) {
    iconName = 'warning';
  }
  return (
    <SdkToast
      {...props}
      className={cn(styles.toast, className)}
    >
      <div className={styles.toast__header}>
        {iconName.length > 0 && (
          <ToastIcon
            name={iconName as IconName}
            $type={type}
          />
        )}
        <ToastTitle className={styles.toast__title}>{title}</ToastTitle>
        <ToastClose
          render={
            <IconButton
              icon="cross"
              type="ghost"
              aria-label="Close"
            />
          }
        />
      </div>
      {(description || actions.length > 0) && (
        <div className={styles['toast__description-container']}>
          <ToastDescription className={styles['toast__description-content']}>
            {description}
          </ToastDescription>
          {actions.length > 0 && (
            <div className={styles['toast__description-content']}>
              {actions.map(({ altText, ...btnProps }) => (
                <div key={altText}>
                  <ToastClose
                    // Button's `type` is its variant: the part's
                    // `type="button"` must not replace it.
                    render={partProps => (
                      <Button
                        {...mergeProps(partProps, btnProps)}
                        type={btnProps.type}
                      />
                    )}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </SdkToast>
  );
};
ToastItem.displayName = 'ToastItem';

/** The item of a rendered `Toast`: it re-renders with that `Toast`'s props. */
const LiveToastItem = ({ source }: { source: ToastSource }) => {
  const props = useSyncExternalStore(source.subscribe, source.get, source.get);
  return <ToastItem {...props} />;
};
LiveToastItem.displayName = 'LiveToastItem';

const renderToastData = ({ toast, source }: ToastData) =>
  source ? <LiveToastItem source={source} /> : <ToastItem {...toast} />;

const createToastSource = (initial: ToastProps) => {
  let props = initial;
  const listeners = new Set<() => void>();
  return {
    get: () => props,
    set: (next: ToastProps) => {
      props = next;
      listeners.forEach(listener => listener());
    },
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
};

/**
 * Shows a toast in the nearest `ToastProvider` while it is mounted. It renders
 * nothing where it is placed. To show a toast from an event, use `createToast`.
 */
export const Toast = ({
  onClose,
  onOpenChange,
  align,
  open = true,
  ...toast
}: ToastComponentProps) => {
  const queue = useContext(ToastQueueContext);
  if (!queue) {
    throw new Error('Toast must be rendered inside a ToastProvider or ClickUIProvider.');
  }
  const generatedId = useId();
  const id = toast.id ?? generatedId;
  const callbacks = useRef({ onClose, onOpenChange });
  const [source] = useState(() => createToastSource(toast));
  // The user closed it: it stays closed until `Toast` mounts again.
  const [dismissed, setDismissed] = useState(false);
  const isShown = open && !dismissed;

  useEffect(() => {
    callbacks.current = { onClose, onOpenChange };
    source.set(toast);
  });

  const { title, type, toastType, duration } = toast;
  const description =
    typeof toast.description === 'string' ? toast.description : undefined;

  // Queues the toast, and queues it again when what it says or its timing
  // changes, which announces it and restarts its timer. Other props reach the
  // item through `source` without that.
  useEffect(() => {
    if (!isShown) {
      return;
    }
    queue.show(
      {
        ...source.get(),
        id,
        onOpenChange: nextOpen => {
          if (!nextOpen) {
            setDismissed(true);
          }
          callbacks.current.onOpenChange?.(nextOpen);
          callbacks.current.onClose?.(nextOpen);
        },
      },
      align ?? 'end',
      source
    );
  }, [queue, source, id, align, isShown, title, description, type, toastType, duration]);

  useEffect(() => {
    if (!isShown) {
      return;
    }
    return () => queue.remove(id);
  }, [queue, id, align, isShown]);

  return null;
};
Toast.displayName = 'Toast';

export const ToastProvider = ({
  children,
  align = 'end',
  duration = DEFAULT_DURATION,
  label,
}: ToastProviderProps) => {
  // A queue per provider, so two providers never show each other's toasts.
  const [toaster] = useState(() => createToaster<ReactNode>());
  const [lifecycle] = useState(() => ({
    isMounted: false,
    // Toasts closed without telling their creator: removed ones, and all of
    // them once the provider is gone.
    isSilent: false,
    // Toasts without an id queued in the current tick, by what they say.
    recent: new Map<string, string>(),
    count: 0,
  }));

  // StrictMode runs this cleanup and the effect again right after mounting.
  // Wait a tick to tell that from a real unmount, which empties the queue.
  useEffect(() => {
    lifecycle.isMounted = true;
    return () => {
      lifecycle.isMounted = false;
      queueMicrotask(() => {
        if (!lifecycle.isMounted) {
          lifecycle.isSilent = true;
          toaster.dismiss();
        }
      });
    };
  }, [toaster, lifecycle]);

  // An effect that creates a toast runs twice on mount under StrictMode. The
  // same toast queued twice in one tick, without an id, is one toast.
  const idFor = useCallback(
    (toast: ToastProps) => {
      if (toast.id !== undefined) {
        return toast.id;
      }
      if (typeof toast.description === 'object' && toast.description !== null) {
        return undefined;
      }
      const key = JSON.stringify([toast.title, toast.description, toast.type]);
      const recent = lifecycle.recent.get(key);
      if (recent !== undefined) {
        return recent;
      }
      if (lifecycle.recent.size === 0) {
        queueMicrotask(() => lifecycle.recent.clear());
      }
      const id = `click-ui-toast-${++lifecycle.count}`;
      lifecycle.recent.set(key, id);
      return id;
    },
    [lifecycle]
  );

  // The provider shows the toasts addressed to its own corner; the rest are
  // dropped, as before the migration.
  const show = useCallback(
    (toast: ToastProps, toastAlign: ToastAlignment, source?: ToastSource) => {
      if (toastAlign !== align) {
        return;
      }
      const data: ToastData = { toast, source };
      toaster({
        id: idFor(toast),
        title: toast.title,
        description: toast.description,
        type: SDK_TYPES[toast.type ?? 'default'],
        duration: toast.duration ?? duration,
        // Announced through UI SDK's shared live regions, once per toast.
        priority: toast.toastType === 'background' ? 'polite' : 'assertive',
        data,
        onDismiss: () => {
          if (!lifecycle.isSilent) {
            toast.onOpenChange?.(false);
          }
        },
      });
    },
    [toaster, align, duration, idFor, lifecycle]
  );

  const queue = useMemo<ToastQueue>(
    () => ({
      show,
      remove: id => {
        const wasSilent = lifecycle.isSilent;
        lifecycle.isSilent = true;
        toaster.dismiss(id);
        lifecycle.isSilent = wasSilent;
      },
    }),
    [show, toaster, lifecycle]
  );

  useEffect(() => {
    const listener = (toast: ToastProps) => show(toast, toast.align ?? 'end');

    toastsEventEmitter.on(listener);

    return () => toastsEventEmitter.off(listener);
  }, [show]);

  const value = useMemo<ToastContextProps>(
    () => ({
      createToast: (toast, toastAlign = align) => show(toast, toastAlign),
    }),
    [show, align]
  );

  return (
    <ToastContext.Provider value={value}>
      <ToastQueueContext.Provider value={queue}>{children}</ToastQueueContext.Provider>
      {/* aria-live exempts the region from the aria-hidden sweep Radix modal
          layers run, keeping toasts over a Dialog or Select in the
          accessibility tree. "off" keeps the visible region silent: the
          announcement comes from UI SDK's own live regions. */}
      <ToastRegion
        toaster={toaster}
        side="bottom"
        align={align}
        // Every toast shows, in a plain column: no collapsed stack, no queue.
        expanded
        maxVisible={Infinity}
        shortcut="F8"
        aria-label={label}
        aria-live="off"
        className={styles['toast-viewport']}
      >
        {/* `data` is the ToastData this provider queued in `show`. */}
        {toast => renderToastData(toast.data as ToastData)}
      </ToastRegion>
    </ToastContext.Provider>
  );
};
