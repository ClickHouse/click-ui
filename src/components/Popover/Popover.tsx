import { polymorphicForwardRef } from '@/lib/polymorphicForwardRef';
import {
  Popover as SdkPopover,
  PopoverClose as SdkPopoverClose,
  PopoverContent as SdkPopoverContent,
  PopoverTrigger as SdkPopoverTrigger,
} from '@ui-sdk/react/popover';
import { mergeProps } from '@ui-sdk/react/primitive';
import { GenericMenuPanel } from '@/components/GenericMenu';
import {
  POPUP_ARROW_HEIGHT,
  useDismissHandlers,
  useDismissHandlersRoot,
  withoutIgnoredProps,
  useFinalFocus,
  useInitialFocus,
} from '@/components/GenericMenu/popupCompat';
import {
  ComponentProps,
  ComponentPropsWithRef,
  ElementType,
  ReactElement,
  ReactNode,
  Ref,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react';
import { cn, cva } from '@/lib/cva';
import { Button } from '@/components/Button';
import { IconButton } from '@/components/IconButton';
import { useResolvedPortalContainer } from '@/providers/PortalContext';
import { mergeRefs } from '@/utils/mergeRefs';
import type {
  PopoverContentProps,
  PopoverProps,
  PopoverTriggerProps,
} from './Popover.types';
import styles from './Popover.module.css';

// UI SDK takes the offset as a number of pixels, so it cannot come from a CSS token.
const SIDE_OFFSET = 4;

interface AnchorContextValue {
  anchor: HTMLElement | null;
  setAnchor: (element: HTMLElement | null) => void;
}

/** Carries the element of `Popover.Trigger`'s `anchor` to `Popover.Content`. */
const AnchorContext = createContext<AnchorContextValue | null>(null);

export const Popover = ({ children, onOpenChange, ...props }: PopoverProps) => {
  const { handleOpenChange, provide } = useDismissHandlersRoot(onOpenChange);
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const anchorContext = useMemo(() => ({ anchor, setAnchor }), [anchor]);

  return (
    <SdkPopover
      {...props}
      onOpenChange={handleOpenChange}
    >
      {provide(
        <AnchorContext.Provider value={anchorContext}>{children}</AnchorContext.Provider>
      )}
    </SdkPopover>
  );
};

type ElementWithRef = ReactElement<Record<string, unknown> & { ref?: Ref<HTMLElement> }>;

const PopoverAnchor = ({ children }: { children: ReactNode }) => {
  const setAnchor = useContext(AnchorContext)?.setAnchor;
  const child = isValidElement(children) ? (children as ElementWithRef) : undefined;
  const childRef = child?.props.ref;
  const ref = useMemo(
    () => mergeRefs<HTMLElement>([setAnchor ?? null, childRef ?? null]),
    [setAnchor, childRef]
  );

  return child ? cloneElement(child, { ref }) : children;
};

const PopoverTrigger = ({
  anchor,
  asChild,
  children,
  type,
  disabled,
  ...rest
}: PopoverTriggerProps) => {
  // The trigger renders as the child or the wrapper, not always UI SDK's default button.
  const props = rest as ComponentProps<typeof SdkPopoverTrigger>;
  const anchorNode = anchor && <PopoverAnchor>{anchor}</PopoverAnchor>;
  const wrapper = <div className={styles.trigger}>{children}</div>;

  // `asChild={false}` keeps a native button around the wrapper.
  if (asChild === false) {
    return (
      <>
        <SdkPopoverTrigger
          type={type}
          disabled={disabled}
          {...props}
        >
          {wrapper}
        </SdkPopoverTrigger>
        {anchorNode}
      </>
    );
  }

  const child: ReactElement<Record<string, unknown>> =
    asChild && isValidElement<Record<string, unknown>>(children) ? children : wrapper;
  const childType = child.type;
  const isClickUIButton = childType === Button || childType === IconButton;

  return (
    <>
      <SdkPopoverTrigger
        disabled={disabled}
        {...props}
        render={({ type: partType, ...partProps }) => {
          // UI SDK sets `type="button"` on its trigger. A click-ui `Button` or
          // `IconButton` reads `type` as its variant and takes its native type
          // from `htmlType`; other non-button elements take no `type` at all.
          const typeProps = isClickUIButton
            ? { htmlType: type ?? partType }
            : childType === 'button'
              ? { type: type ?? partType }
              : type
                ? { type }
                : {};
          // Only add the key when disabled: an `aria-disabled` of `undefined`
          // would replace the one a `Button` sets for its own `disabled` or `loading`.
          const disabledProps = disabled ? { 'aria-disabled': true } : {};

          return cloneElement(
            child,
            mergeProps({ ...partProps, ...typeProps, ...disabledProps }, child.props)
          );
        }}
      />
      {anchorNode}
    </>
  );
};
PopoverTrigger.displayName = 'PopoverTrigger';
Popover.Trigger = PopoverTrigger;

const menuPanelVariants = cva(styles['menu-panel'], {
  variants: {
    showClose: {
      true: styles['menu-panel_show-close'],
      false: '',
    },
  },
  defaultVariants: {
    showClose: false,
  },
});

type MenuPanelComponent = <T extends ElementType = 'div'>(
  props: ComponentProps<typeof GenericMenuPanel<T>> & { showClose?: boolean }
) => ReactNode;

const MenuPanelRender = <T extends ElementType = 'div'>(
  {
    showClose,
    className,
    ...props
  }: ComponentProps<typeof GenericMenuPanel<T>> & { showClose?: boolean },
  ref: ComponentPropsWithRef<T>['ref']
) => (
  <GenericMenuPanel
    ref={ref}
    {...(props as ComponentProps<typeof GenericMenuPanel>)}
    className={cn(menuPanelVariants({ showClose }), className)}
  />
);

const MenuPanel: MenuPanelComponent = polymorphicForwardRef(MenuPanelRender);

const PopoverContent = ({
  children,
  showArrow,
  showClose,
  forceMount,
  keepMounted,
  container,
  sideOffset = SIDE_OFFSET,
  anchor,
  initialFocus,
  finalFocus,
  ref,
  onOpenAutoFocus,
  onCloseAutoFocus,
  onEscapeKeyDown,
  onPointerDownOutside,
  onFocusOutside,
  onInteractOutside,
  ...props
}: PopoverContentProps) => {
  const portalContainer = useResolvedPortalContainer(container);
  const triggerAnchor = useContext(AnchorContext)?.anchor;
  const contentRef = useRef<HTMLDivElement>(null);
  const mergedRef = useMemo(
    () => mergeRefs<HTMLDivElement>([contentRef, ref ?? null]),
    [ref]
  );
  const openFocus = useInitialFocus(onOpenAutoFocus, contentRef);
  const closeFocus = useFinalFocus(onCloseAutoFocus);
  useDismissHandlers({
    onEscapeKeyDown,
    onPointerDownOutside,
    onFocusOutside,
    onInteractOutside,
  });

  return (
    <MenuPanel
      as={SdkPopoverContent}
      ref={mergedRef}
      type="popover"
      showClose={showClose}
      showArrow={showArrow}
      sideOffset={sideOffset + (showArrow ? POPUP_ARROW_HEIGHT : 0)}
      container={portalContainer}
      keepMounted={keepMounted ?? forceMount}
      anchor={anchor ?? triggerAnchor ?? undefined}
      initialFocus={initialFocus ?? openFocus}
      finalFocus={finalFocus ?? closeFocus}
      {...withoutIgnoredProps(props)}
    >
      {children}
      {/* Rendered last so it takes focus after the panel's interactive elements */}
      {showClose && (
        <SdkPopoverClose
          render={({ type: htmlType, ...closeProps }) => (
            // `type` is the IconButton's variant; its native type is `htmlType`.
            <IconButton
              {...closeProps}
              htmlType={htmlType}
              className={styles['close-button']}
              icon="cross"
              type="ghost"
              size="sm"
              aria-label="Close"
            />
          )}
        />
      )}
    </MenuPanel>
  );
};
PopoverContent.displayName = 'PopoverContent';
Popover.Content = PopoverContent;
