import type { HorizontalDirection } from '@/types';
import { HTMLAttributes, MouseEvent, ReactNode } from 'react';
import type { IconName } from '@/components/Icon';

export type BadgeState =
  'default' | 'success' | 'neutral' | 'danger' | 'disabled' | 'warning' | 'info';

export type BadgeSize = 'sm' | 'md';
export type BadgeType = 'opaque' | 'solid';

export interface CommonBadgeProps extends HTMLAttributes<HTMLDivElement> {
  text: ReactNode;
  state?: BadgeState;
  size?: BadgeSize;
  type?: BadgeType;
  icon?: IconName;
  iconDir?: HorizontalDirection;
  ellipsisContent?: boolean;
}

export interface DismissibleBadge extends CommonBadgeProps {
  dismissible: true;
  onClose: (e: MouseEvent<HTMLOrSVGElement>) => void;
  /**
   * Element for the dismiss control. Use `span` only when the badge sits inside
   * a button (a button cannot contain a focusable element): the control is then
   * pointer-only and hidden from assistive technology, so provide another way
   * to remove the item from the keyboard. The click still reaches the host
   * button, so stop it in `onClose`, as MultiSelect does. Defaults to `button`.
   */
  closeElement?: 'button' | 'span';
}

export interface NonDismissibleBadge extends CommonBadgeProps {
  dismissible?: never;
  onClose?: never;
  closeElement?: never;
}

export type BadgeProps = DismissibleBadge | NonDismissibleBadge;
