import { HTMLAttributes, MouseEventHandler, ReactNode } from 'react';

export type StepperType = 'numbered' | 'bulleted';
export type StepStatus = 'active' | 'complete' | 'incomplete';
export type VerticalStepperSize = 'sm' | 'md';

export interface VerticalStepperProps extends HTMLAttributes<HTMLDivElement> {
  type?: StepperType;
  /** Defaults to `md`. */
  size?: VerticalStepperSize;
}

export interface VerticalStepProps extends HTMLAttributes<HTMLElement> {
  status?: StepStatus;
  collapsed?: boolean;
  label?: ReactNode;
  /** Makes the step header a button; without it the header is not interactive. */
  onClick?: MouseEventHandler<HTMLElement>;
  /** Has effect only together with `onClick`. */
  disabled?: boolean;
}
