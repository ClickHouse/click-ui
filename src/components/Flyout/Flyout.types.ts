import { HTMLAttributes, ReactNode } from 'react';
import type { ContainerProps } from '@/components/Container';
import type { DialogProps } from '@/components/Dialog';

export type FlyoutProps = DialogProps;

export interface FlyoutTriggerProps extends HTMLAttributes<HTMLDivElement> {
  /** The content of the trigger */
  children: ReactNode;
}

export type FlyoutSizeType = 'default' | 'narrow' | 'wide' | 'widest';
export type FlyoutStrategy = 'relative' | 'absolute' | 'fixed';
export type FlyoutType = 'default' | 'inline';
export type FlyoutAlignmentType = 'start' | 'end';

export interface FlyoutContentProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  container?: HTMLElement | null;
  showOverlay?: boolean;
  size?: FlyoutSizeType;
  type?: FlyoutType;
  strategy?: FlyoutStrategy;
  /**
   * Whether a press outside the flyout closes it. Defaults to `false`. Focus
   * moving out of the flyout (with Tab, for example) never closes it.
   */
  closeOnInteractOutside?: boolean;
  width?: string;
  align?: FlyoutAlignmentType;
  /** Whether to show a shadow on the flyout */
  hasShadow?: boolean;
  /**
   * Runs on a press outside the flyout; focus moving out does not call it.
   * `preventDefault()` keeps it open when `closeOnInteractOutside` is set.
   * `event.target` is the element that was pressed.
   */
  onInteractOutside?: (event: CustomEvent) => void;
  /** Runs when Escape asks to close the flyout. `preventDefault()` keeps it open. */
  onEscapeKeyDown?: (event: KeyboardEvent) => void;
  /**
   * Runs on a press outside the flyout, before `onInteractOutside`.
   * `event.target` is the element that was pressed.
   */
  onPointerDownOutside?: (event: CustomEvent) => void;
  /**
   * Accepted for compatibility with the Radix-based Flyout. Never called: focus
   * leaving the flyout does not close it.
   */
  onFocusOutside?: (event: CustomEvent) => void;
  /** Runs before focus moves into the flyout. `preventDefault()` keeps focus where the handler left it. */
  onOpenAutoFocus?: (event: Event) => void;
  /**
   * Runs before focus leaves the closing flyout. `preventDefault()` stops focus
   * returning to the trigger: it stays where the handler moved it, or goes
   * nowhere when the handler did not move it.
   */
  onCloseAutoFocus?: (event: Event) => void;
}

interface TitleHeaderProps extends Omit<
  ContainerProps,
  | 'orientation'
  | 'justifyContent'
  | 'alignItems'
  | 'component'
  | 'padding'
  | 'gap'
  | 'children'
  | 'fillWidth'
> {
  title: string;
  description?: string;
  type?: FlyoutType;
  children?: never;
  showClose?: boolean;
  showSeparator?: boolean;
  className?: string;
}

interface ChildrenHeaderProps extends Omit<
  ContainerProps,
  | 'orientation'
  | 'justifyContent'
  | 'alignItems'
  | 'component'
  | 'padding'
  | 'gap'
  | 'fillWidth'
> {
  title?: never;
  type?: FlyoutType;
  description?: never;
  showClose?: boolean;
  showSeparator?: boolean;
  className?: string;
}

export type FlyoutHeaderProps = TitleHeaderProps | ChildrenHeaderProps;

export interface FlyoutFooterProps extends Omit<
  ContainerProps<'div'>,
  'orientation' | 'justifyContent' | 'component' | 'padding' | 'gap'
> {
  type?: FlyoutType;
  className?: string;
}
