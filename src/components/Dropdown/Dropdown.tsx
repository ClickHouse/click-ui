import { polymorphicForwardRef } from '@/lib/polymorphicForwardRef';
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from '@ui-sdk/react/menu';
import {
  ComponentProps,
  ComponentPropsWithRef,
  ElementType,
  ReactElement,
  ReactNode,
  Ref,
  cloneElement,
  forwardRef,
  isValidElement,
  useContext,
  useMemo,
} from 'react';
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
import { useInputModality } from '@/hooks/internal';
import { IconWrapper } from '@/components/IconWrapper';
import { Icon } from '@/components/Icon';
import { useResolvedPortalContainer } from '@/providers/PortalContext';
import type {
  DropdownContentProps,
  DropdownItemProps,
  DropdownProps,
  DropdownSubProps,
  DropdownSubTriggerProps,
  DropdownTriggerProps,
} from './Dropdown.types';
import styles from './Dropdown.module.css';

// UI SDK takes the padding and the offset as numbers of pixels, so they cannot come from CSS tokens.
const COLLISION_PADDING = 8;
const SIDE_OFFSET = 4;

export const Dropdown = ({ dir, onOpenChange, children, ...props }: DropdownProps) => {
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

type DropdownMenuItemComponent = <T extends ElementType = 'div'>(
  props: ComponentProps<typeof GenericMenuItem<T>>
) => ReactNode;

const DropdownMenuItemRender = <T extends ElementType = 'div'>(
  { className, ...props }: ComponentProps<typeof GenericMenuItem<T>>,
  ref: ComponentPropsWithRef<T>['ref']
) => (
  <GenericMenuItem
    ref={ref}
    {...(props as ComponentProps<typeof GenericMenuItem>)}
    className={cn(styles['dropdown-menu-item'], className)}
  />
);

const DropdownMenuItem: DropdownMenuItemComponent =
  polymorphicForwardRef(DropdownMenuItemRender);

const DropdownTrigger = ({
  sub,
  children,
  ...props
}: DropdownSubTriggerProps | DropdownTriggerProps) => {
  if (sub) {
    const { icon, iconDir, tooltipProps, ...menuProps } =
      props as DropdownSubTriggerProps;
    return (
      <DropdownMenuItem
        as={MenuSubTrigger}
        {...menuProps}
      >
        <IconWrapper
          icon={icon}
          iconDir={iconDir}
          tooltipProps={{ side: 'right', ...tooltipProps }}
        >
          {children}
        </IconWrapper>
        <Icon name="chevron-right" />
      </DropdownMenuItem>
    );
  }

  const { className, asChild, role, tabIndex, ...rest } = props as DropdownTriggerProps;
  // The trigger renders as the wrapper `div`, not UI SDK's default button.
  const triggerProps = rest as ComponentProps<typeof MenuTrigger>;

  if (asChild === false) {
    return (
      <MenuTrigger
        {...triggerProps}
        role={role}
        tabIndex={tabIndex}
        className={cn(styles['dropdown-trigger'], className)}
      >
        <div>{children}</div>
      </MenuTrigger>
    );
  }

  return (
    <MenuTrigger
      {...triggerProps}
      className={cn(styles['dropdown-trigger'], className)}
      render={partProps => {
        // The wrapper holds the consumer's own control, so it stays out of the
        // tab order and takes no button role or type unless the consumer asks.
        const wrapperProps: Record<string, unknown> = { ...partProps, role, tabIndex };
        delete wrapperProps.type;
        return <div {...wrapperProps}>{children}</div>;
      }}
    />
  );
};

DropdownTrigger.displayName = 'DropdownTrigger';
Dropdown.Trigger = DropdownTrigger;

type DropdownMenuContentComponent = <T extends ElementType = 'div'>(
  props: ComponentProps<typeof GenericMenuPanel<T>>
) => ReactNode;

const DropdownMenuContentRender = <T extends ElementType = 'div'>(
  { className, ...props }: ComponentProps<typeof GenericMenuPanel<T>>,
  ref: ComponentPropsWithRef<T>['ref']
) => (
  <GenericMenuPanel
    ref={ref}
    {...(props as ComponentProps<typeof GenericMenuPanel>)}
    className={cn(styles['dropdown-menu-content'], className)}
  />
);

const DropdownMenuContent: DropdownMenuContentComponent = polymorphicForwardRef(
  DropdownMenuContentRender
);

const DropdownContent = ({
  sub,
  children,
  container,
  showArrow,
  responsivePositioning = true,
  align,
  forceMount,
  keepMounted,
  finalFocus,
  onCloseAutoFocus,
  onEscapeKeyDown,
  onPointerDownOutside,
  onFocusOutside,
  onInteractOutside,
  ...props
}: DropdownContentProps) => {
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
    <DropdownMenuContent
      dir={dir}
      {...withoutIgnoredProps(props)}
      type="dropdown-menu"
      showArrow={showArrow}
      as={ContentElement}
      // The Radix-based Dropdown centered the menu under its trigger.
      align={align ?? (sub ? undefined : 'center')}
      container={portalContainer}
      keepMounted={keepMounted ?? forceMount}
      finalFocus={finalFocus ?? closeFocus}
      sideOffset={SIDE_OFFSET + (showArrow ? POPUP_ARROW_HEIGHT : 0)}
      collisionPadding={responsivePositioning ? COLLISION_PADDING : undefined}
      {...inputModalityProps}
    >
      {children}
    </DropdownMenuContent>
  );
};

DropdownContent.displayName = 'DropdownContent';
Dropdown.Content = DropdownContent;

const DropdownGroup = ({
  className,
  ...props
}: Omit<ComponentProps<typeof MenuGroup>, 'className'> & { className?: string }) => {
  return (
    <MenuGroup
      {...props}
      className={cn(styles['dropdown-group'], className)}
    />
  );
};

DropdownGroup.displayName = 'DropdownGroup';
Dropdown.Group = DropdownGroup;

// MenuSub renders no DOM node, so it takes only UI SDK's submenu props.
const DropdownSub = ({ onOpenChange, children, ...props }: DropdownSubProps) => {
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

DropdownSub.displayName = 'DropdownSub';
Dropdown.Sub = DropdownSub;

const DropdownItem = forwardRef<HTMLElement, DropdownItemProps>(
  (
    {
      icon,
      iconDir,
      type = 'default',
      tooltipProps,
      asChild,
      children,
      textValue,
      onSelect,
      ...props
    },
    ref
  ) => {
    const { itemRef, handleSelect } = useItemClick(onSelect);
    const mergedRef = useMemo(
      () => mergeRefs<HTMLElement>([itemRef, ref]),
      [itemRef, ref]
    );
    // With `asChild` the child element becomes the menu item and its own
    // children become the label.
    const child: ReactElement<{ children?: ReactNode }> | undefined =
      asChild && isValidElement<{ children?: ReactNode }>(children)
        ? children
        : undefined;

    const content = (
      <IconWrapper
        icon={icon}
        iconDir={iconDir}
        tooltipProps={{ side: 'right', ...tooltipProps }}
      >
        {child ? child.props.children : children}
      </IconWrapper>
    );

    return (
      <DropdownMenuItem
        ref={mergedRef as Ref<HTMLDivElement>}
        as={MenuItem}
        type={type}
        label={textValue}
        {...props}
        onSelect={handleSelect}
        render={child ? cloneElement(child, undefined, content) : undefined}
      >
        {content}
      </DropdownMenuItem>
    );
  }
);

DropdownItem.displayName = 'DropdownItem';
Dropdown.Item = DropdownItem;

export default Dropdown;
