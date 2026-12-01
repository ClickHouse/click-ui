import {
  HoverCard as SdkHoverCard,
  HoverCardContent as SdkHoverCardContent,
  HoverCardTrigger as SdkHoverCardTrigger,
} from '@ui-sdk/react/hover-card';
import { isValidElement } from 'react';
import { GenericPopoverMenuPanel } from '@/components/GenericMenu';
import {
  POPUP_ARROW_HEIGHT,
  useDismissHandlers,
  useDismissHandlersRoot,
  withoutIgnoredProps,
} from '@/components/GenericMenu/popupCompat';
import { cn } from '@/lib/cva';
import { useResolvedPortalContainer } from '@/providers/PortalContext';
import type {
  HoverCardContentProps,
  HoverCardProps,
  HoverCardTriggerProps,
} from './HoverCard.types';
import styles from './HoverCard.module.css';

// The delays the Radix-based HoverCard used.
const OPEN_DELAY = 700;
const CLOSE_DELAY = 300;

export const HoverCard = ({
  children,
  openDelay,
  delay,
  closeDelay = CLOSE_DELAY,
  onOpenChange,
  ...props
}: HoverCardProps) => {
  const { handleOpenChange, provide } = useDismissHandlersRoot(onOpenChange);
  return (
    <SdkHoverCard
      {...props}
      delay={openDelay ?? delay ?? OPEN_DELAY}
      closeDelay={closeDelay}
      onOpenChange={handleOpenChange}
    >
      {provide(children)}
    </SdkHoverCard>
  );
};

const HoverCardTrigger = ({
  children,
  className,
  asChild,
  ...props
}: HoverCardTriggerProps) => {
  const child = asChild && isValidElement(children) ? children : undefined;
  return (
    <SdkHoverCardTrigger
      {...props}
      className={cn(styles['hover-card__trigger'], className)}
      render={child}
    >
      {child ? undefined : children}
    </SdkHoverCardTrigger>
  );
};
HoverCardTrigger.displayName = 'HoverCardTrigger';
HoverCard.Trigger = HoverCardTrigger;

const HoverCardContent = ({
  children,
  showArrow,
  forceMount,
  keepMounted,
  container,
  sideOffset = 0,
  onEscapeKeyDown,
  onPointerDownOutside,
  onFocusOutside,
  onInteractOutside,
  ...props
}: HoverCardContentProps) => {
  const portalContainer = useResolvedPortalContainer(container);
  useDismissHandlers({
    onEscapeKeyDown,
    onPointerDownOutside,
    onFocusOutside,
    onInteractOutside,
  });

  return (
    <GenericPopoverMenuPanel
      as={SdkHoverCardContent}
      type="hover-card"
      showArrow={showArrow}
      sideOffset={sideOffset + (showArrow ? POPUP_ARROW_HEIGHT : 0)}
      container={portalContainer}
      keepMounted={keepMounted ?? forceMount}
      {...withoutIgnoredProps(props)}
    >
      {children}
    </GenericPopoverMenuPanel>
  );
};
HoverCardContent.displayName = 'HoverCardContent';
HoverCard.Content = HoverCardContent;
