import type {
  HoverCard as SdkHoverCard,
  HoverCardContent as SdkHoverCardContent,
  HoverCardTrigger as SdkHoverCardTrigger,
} from '@ui-sdk/react/hover-card';
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import type {
  DismissHandlers,
  IgnoredPlacementProps,
} from '@/components/GenericMenu/popupCompat';

export interface HoverCardProps extends ComponentProps<typeof SdkHoverCard> {
  /** Milliseconds the pointer rests on the trigger before the card opens. Defaults to `700`. Same as `delay`. */
  openDelay?: number;
}

export interface HoverCardTriggerProps extends Omit<
  ComponentProps<typeof SdkHoverCardTrigger>,
  'className' | 'style' | 'children' | 'render'
> {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Use the single child element as the trigger instead of rendering an `a`. The child must forward `ref` and props. */
  asChild?: boolean;
}

export interface HoverCardContentProps
  extends
    Omit<
      ComponentProps<typeof SdkHoverCardContent>,
      'container' | 'className' | 'style' | 'children' | 'render'
    >,
    DismissHandlers,
    IgnoredPlacementProps {
  className?: string;
  style?: CSSProperties;
  showArrow?: boolean;
  /** Keeps the closed card in the DOM, hidden. */
  forceMount?: true;
  container?: HTMLElement | null;
  children: ReactNode;
}
