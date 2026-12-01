import type {
  Tooltip as SdkTooltip,
  TooltipContent as SdkTooltipContent,
} from '@ui-sdk/react/tooltip';
import { ComponentProps, HTMLAttributes, ReactNode, Ref } from 'react';

export interface TooltipProps extends Omit<ComponentProps<typeof SdkTooltip>, 'delay'> {
  disabled?: boolean;
  /** Milliseconds the pointer rests on the trigger before the tooltip opens. */
  delayDuration?: number;
  /** Accepted for compatibility with the Radix-based Tooltip. Has no effect. */
  disableHoverableContent?: boolean;
}

export interface TooltipTriggerProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Use the single child element as the trigger instead of wrapping it in a
   * `div`. The child must forward `ref` and props.
   */
  asChild?: boolean;
  ref?: Ref<HTMLElement>;
}

type TooltipSide = 'top' | 'right' | 'bottom' | 'left';

export interface TooltipContentProps extends Omit<
  ComponentProps<typeof SdkTooltipContent>,
  'container' | 'children' | 'collisionPadding'
> {
  children?: ReactNode;
  showArrow?: boolean;
  maxWidth?: string;
  /** Element the tooltip renders into. Defaults to the `PortalProvider` container, then `document.body`. */
  container?: HTMLElement | null;
  /**
   * Distance in pixels kept from the viewport edges. The per-side object form
   * is deprecated: its largest value applies to every side.
   */
  collisionPadding?: number | Partial<Record<TooltipSide, number>>;
  /** @deprecated Accepted for compatibility with the Radix-based Tooltip. Has no effect: the tooltip always avoids collisions. */
  avoidCollisions?: boolean;
  /** @deprecated Accepted for compatibility with the Radix-based Tooltip. Has no effect: the viewport is the boundary. */
  collisionBoundary?: Element | null | Array<Element | null>;
  /** @deprecated Accepted for compatibility with the Radix-based Tooltip. Has no effect. */
  sticky?: 'partial' | 'always';
  /** @deprecated Accepted for compatibility with the Radix-based Tooltip. Has no effect: the tooltip closes when its trigger is hidden. */
  hideWhenDetached?: boolean;
  /** @deprecated Accepted for compatibility with the Radix-based Tooltip. Has no effect: the content stays mounted while closed. */
  forceMount?: true;
  /** @deprecated Use `onOpenChange` on `Tooltip` and its `details.reason`. Runs before an Escape press closes the tooltip; `preventDefault()` keeps it open. */
  onEscapeKeyDown?: (event: KeyboardEvent) => void;
  /** @deprecated Use `onOpenChange` on `Tooltip` and its `details.reason`. Runs before a press outside closes the tooltip; `preventDefault()` keeps it open. */
  onPointerDownOutside?: (event: CustomEvent<{ originalEvent: Event }>) => void;
}
