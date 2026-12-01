import { polymorphicForwardRef } from '@/lib/polymorphicForwardRef';
import {
  Menu,
  MenuContent,
  MenuContextTrigger,
  MenuGroup,
  MenuItem,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
} from '@ui-sdk/react/menu';
import {
  ComponentProps,
  ComponentPropsWithRef,
  ElementType,
  ReactNode,
  forwardRef,
  useContext,
  useMemo,
} from 'react';
import { Icon } from '@/components/Icon';
import { GenericMenuItem, GenericMenuPanel } from '@/components/GenericMenu';
import {
  POPUP_ARROW_HEIGHT,
  PopupDirContext,
  useDismissHandlers,
  useDismissHandlersRoot,
  useFinalFocus,
  useItemClick,
  withoutIgnoredProps,
} from '@/components/GenericMenu/popupCompat';
import { cn } from '@/lib/cva';
import { mergeRefs } from '@/utils/mergeRefs';
import { IconWrapper } from '@/components/IconWrapper/IconWrapper';
import { useInputModality } from '@/hooks/internal';
import type {
  ContextMenuContentProps,
  ContextMenuItemProps,
  ContextMenuProps,
  ContextMenuSubProps,
  ContextMenuSubTriggerProps,
  ContextMenuTriggerProps,
} from './ContextMenu.types';
import { useResolvedPortalContainer } from '@/providers/PortalContext';
import styles from './ContextMenu.module.css';

// UI SDK takes the offset as a number of pixels, so it cannot come from a CSS token.
const POINTER_OFFSET = 2;

export const ContextMenu = ({
  dir,
  onOpenChange,
  children,
  ...props
}: ContextMenuProps) => {
  const { handleOpenChange, provide } = useDismissHandlersRoot(onOpenChange);
  return (
    <Menu
      {...props}
      onOpenChange={handleOpenChange}
    >
      {provide(
        <PopupDirContext.Provider value={dir}>{children}</PopupDirContext.Provider>
      )}
    </Menu>
  );
};

const ContextMenuTrigger = forwardRef<HTMLDivElement, ContextMenuTriggerProps>(
  ({ className, ...props }, ref) => {
    return (
      <MenuContextTrigger
        ref={ref}
        {...props}
        className={cn(styles.trigger, className)}
      />
    );
  }
);

ContextMenuTrigger.displayName = 'ContextMenuTrigger';
ContextMenu.Trigger = ContextMenuTrigger;

const ContextMenuSubTrigger = ({
  icon,
  iconDir,
  children,
  ...props
}: ContextMenuSubTriggerProps) => {
  return (
    <GenericMenuItem
      as={MenuSubTrigger}
      {...props}
    >
      <IconWrapper
        icon={icon}
        iconDir={iconDir}
      >
        {children}
      </IconWrapper>
      <div className="dropdown-arrow">
        <Icon name="chevron-right" />
      </div>
    </GenericMenuItem>
  );
};

ContextMenuSubTrigger.displayName = 'ContextMenuSubTrigger';
ContextMenu.SubTrigger = ContextMenuSubTrigger;

type RightMenuContentComponent = <T extends ElementType = 'div'>(
  props: ComponentProps<typeof GenericMenuPanel<T>>
) => ReactNode;

const RightMenuContentRender = <T extends ElementType = 'div'>(
  { className, ...props }: ComponentProps<typeof GenericMenuPanel<T>>,
  ref: ComponentPropsWithRef<T>['ref']
) => (
  <GenericMenuPanel
    ref={ref}
    {...(props as ComponentProps<typeof GenericMenuPanel>)}
    className={cn(styles['right-menu-content'], className)}
  />
);

const RightMenuContent: RightMenuContentComponent =
  polymorphicForwardRef(RightMenuContentRender);

const ContextMenuContent = ({
  sub,
  children,
  container,
  showArrow,
  forceMount,
  keepMounted,
  finalFocus,
  sideOffset,
  onCloseAutoFocus,
  onEscapeKeyDown,
  onPointerDownOutside,
  onFocusOutside,
  onInteractOutside,
  // TODO: remove deprecated side and align
  // eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-deprecated -- pulled out so the deprecated prop is not forwarded
  side,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-deprecated -- pulled out so the deprecated prop is not forwarded
  align,
  ...props
}: ContextMenuContentProps) => {
  const ContentElement = sub ? MenuSubContent : MenuContent;
  const inputModalityProps = useInputModality();
  const portalContainer = useResolvedPortalContainer(container);
  const dir = useContext(PopupDirContext);
  const closeFocus = useFinalFocus(onCloseAutoFocus);
  useDismissHandlers({
    onEscapeKeyDown,
    onPointerDownOutside,
    onFocusOutside,
    onInteractOutside,
  });

  return (
    <RightMenuContent
      dir={dir}
      {...withoutIgnoredProps(props)}
      type="context-menu"
      showArrow={showArrow}
      as={ContentElement}
      // The Radix-based ContextMenu opened to the right of the pointer.
      side={sub ? undefined : 'right'}
      align={sub ? undefined : 'start'}
      container={portalContainer}
      keepMounted={keepMounted ?? forceMount}
      finalFocus={finalFocus ?? closeFocus}
      sideOffset={
        showArrow
          ? (sideOffset ?? 0) + POPUP_ARROW_HEIGHT
          : (sideOffset ?? (sub ? undefined : POINTER_OFFSET))
      }
      {...inputModalityProps}
    >
      {children}
    </RightMenuContent>
  );
};

ContextMenuContent.displayName = 'ContextMenuContent';
ContextMenu.Content = ContextMenuContent;

const ContextMenuGroup = ({
  className,
  ...props
}: Omit<ComponentProps<typeof MenuGroup>, 'className'> & { className?: string }) => {
  return (
    <MenuGroup
      {...props}
      className={cn(styles.group, className)}
    />
  );
};

ContextMenuGroup.displayName = 'ContextMenuGroup';
ContextMenu.Group = ContextMenuGroup;

const ContextMenuSub = ({ onOpenChange, children, ...props }: ContextMenuSubProps) => {
  const { handleOpenChange, provide } = useDismissHandlersRoot(onOpenChange);
  return (
    <MenuSub
      {...props}
      onOpenChange={handleOpenChange}
    >
      {provide(children)}
    </MenuSub>
  );
};

ContextMenuSub.displayName = 'ContextMenuSub';
ContextMenu.Sub = ContextMenuSub;

const ContextMenuItem = ({
  icon,
  iconDir,
  type = 'default',
  textValue,
  children,
  ref,
  onSelect,
  ...props
}: ContextMenuItemProps) => {
  const { itemRef, handleSelect } = useItemClick(onSelect);
  const mergedRef = useMemo(
    () =>
      mergeRefs<HTMLDivElement>([
        node => {
          itemRef.current = node;
        },
        ref ?? null,
      ]),
    [itemRef, ref]
  );
  return (
    <GenericMenuItem
      as={MenuItem}
      type={type}
      label={textValue}
      {...props}
      ref={mergedRef}
      onSelect={handleSelect}
    >
      <IconWrapper
        icon={icon}
        iconDir={iconDir}
      >
        {children}
      </IconWrapper>
    </GenericMenuItem>
  );
};

ContextMenuItem.displayName = 'ContextMenuItem';
ContextMenu.Item = ContextMenuItem;

export default ContextMenu;
