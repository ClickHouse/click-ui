import {
  Tooltip as SdkTooltip,
  TooltipArrow,
  TooltipContent as SdkTooltipContent,
  TooltipTrigger as SdkTooltipTrigger,
} from '@ui-sdk/react/tooltip';
import { mergeProps } from '@ui-sdk/react/primitive';
import {
  cloneElement,
  ComponentProps,
  CSSProperties,
  isValidElement,
  ReactElement,
  RefObject,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from 'react';
import { cn } from '@/lib/cva';
import { useResolvedPortalContainer } from '@/providers/PortalContext';
import { TooltipContentProps, TooltipProps, TooltipTriggerProps } from './Tooltip.types';
import { TooltipConfigContext } from './TooltipConfigContext';
import styles from './Tooltip.module.css';

/** Height of the arrow, which the content keeps clear of its trigger, as Radix did. */
const ARROW_HEIGHT = 8;

type DismissHandlers = Pick<
  TooltipContentProps,
  'onEscapeKeyDown' | 'onPointerDownOutside'
>;

/** Lets `Tooltip.Content` hand its deprecated dismiss handlers to the root's `onOpenChange`. */
const DismissHandlersContext = createContext<RefObject<DismissHandlers> | null>(null);

const subscribeToNothing = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

/** False during server render and hydration, true once rendering on the client. */
const useIsClient = () =>
  useSyncExternalStore(subscribeToNothing, getClientSnapshot, getServerSnapshot);

export const Tooltip = ({
  children,
  open,
  disabled,
  delayDuration,
  onOpenChange,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept out of the props passed on; UI SDK has no equivalent
  disableHoverableContent: _disableHoverableContent,
  ...props
}: TooltipProps) => {
  const config = useContext(TooltipConfigContext);
  const dismissHandlers = useRef<DismissHandlers>({});

  const handleOpenChange: NonNullable<TooltipProps['onOpenChange']> = (
    nextOpen,
    details
  ) => {
    const { onEscapeKeyDown, onPointerDownOutside } = dismissHandlers.current;
    if (!nextOpen && details.reason === 'escape-key' && details.event) {
      onEscapeKeyDown?.(details.event);
      if (onEscapeKeyDown && details.event.defaultPrevented) {
        details.cancel();
      }
    }
    if (!nextOpen && details.reason === 'outside-press' && details.event) {
      const event = new CustomEvent('dismissableLayer.pointerDownOutside', {
        cancelable: true,
        detail: { originalEvent: details.event },
      });
      onPointerDownOutside?.(event);
      if (event.defaultPrevented) {
        details.cancel();
      }
    }
    onOpenChange?.(nextOpen, details);
  };

  return (
    <DismissHandlersContext.Provider value={dismissHandlers}>
      <SdkTooltip
        open={disabled ? false : open}
        disabled={disabled}
        delay={delayDuration ?? config.delayDuration}
        onOpenChange={handleOpenChange}
        {...props}
      >
        {children}
      </SdkTooltip>
    </DismissHandlersContext.Provider>
  );
};

const TooltipTrigger = ({ asChild, children, ...rest }: TooltipTriggerProps) => {
  // The trigger renders as the child or a div, not the default button.
  const props = rest as ComponentProps<typeof SdkTooltipTrigger>;
  const child: ReactElement<Record<string, unknown>> =
    asChild && isValidElement<Record<string, unknown>>(children) ? (
      children
    ) : (
      <div>{children}</div>
    );

  return (
    <SdkTooltipTrigger
      {...props}
      render={({ type, ...partProps }) =>
        // UI SDK assumes a button trigger. Keep `type` off other elements and
        // components (Button's `type` is its variant), and let the child keep
        // its own tabIndex and role.
        cloneElement(
          child,
          mergeProps(
            child.type === 'button' ? { type, ...partProps } : partProps,
            child.props
          )
        )
      }
    />
  );
};
TooltipTrigger.displayName = 'TooltipTrigger';
Tooltip.Trigger = TooltipTrigger;

const largestPadding = (padding: TooltipContentProps['collisionPadding']) =>
  typeof padding === 'object' ? Math.max(0, ...Object.values(padding)) : padding;

const TooltipContent = ({
  showArrow,
  children,
  sideOffset = 6,
  maxWidth,
  className,
  style,
  container,
  collisionPadding,
  onEscapeKeyDown,
  onPointerDownOutside,
  /* eslint-disable @typescript-eslint/no-unused-vars, @typescript-eslint/no-deprecated -- kept out of the props passed on; UI SDK has no equivalent */
  avoidCollisions: _avoidCollisions,
  collisionBoundary: _collisionBoundary,
  sticky: _sticky,
  hideWhenDetached: _hideWhenDetached,
  forceMount: _forceMount,
  /* eslint-enable @typescript-eslint/no-unused-vars, @typescript-eslint/no-deprecated */
  ...props
}: TooltipContentProps) => {
  const portalContainer = useResolvedPortalContainer(container);
  const isClient = useIsClient();
  const dismissHandlers = useContext(DismissHandlersContext);
  const mergedStyle = useMemo(
    () =>
      ({
        ...(maxWidth ? { '--tooltip-max-width': maxWidth } : {}),
        ...style,
      }) as CSSProperties,
    [maxWidth, style]
  );

  useEffect(() => {
    if (!dismissHandlers) {
      return;
    }
    dismissHandlers.current = { onEscapeKeyDown, onPointerDownOutside };
    return () => {
      dismissHandlers.current = {};
    };
  }, [dismissHandlers, onEscapeKeyDown, onPointerDownOutside]);

  // The content lives outside the trigger's parent, in the given container or
  // `document.body`, so it is valid inside any parent (`p`, `tr`, `li`) and
  // inherits no text styles from it. Neither exists during server render, and
  // the first client render has to match the server's, so render it after that.
  if (!isClient) {
    return null;
  }

  return (
    <SdkTooltipContent
      sideOffset={showArrow ? sideOffset + ARROW_HEIGHT : sideOffset}
      collisionPadding={largestPadding(collisionPadding)}
      container={portalContainer ?? document.body}
      style={mergedStyle}
      {...props}
      className={cn(styles.content, className)}
    >
      {showArrow && <TooltipArrow className={styles.content__arrow} />}
      {children}
    </SdkTooltipContent>
  );
};
TooltipContent.displayName = 'TooltipContent';
Tooltip.Content = TooltipContent;
