import { forwardRef, ReactNode } from 'react';
import { cn, cva } from '@/lib/cva';
import { IconButtonProps } from './IconButton.types';
import styles from './IconButton.module.css';

const iconButtonVariants = cva(styles.iconbutton, {
  variants: {
    type: {
      primary: styles['iconbutton_type_primary'],
      secondary: styles['iconbutton_type_secondary'],
      ghost: styles['iconbutton_type_ghost'],
      danger: styles['iconbutton_type_danger'],
      info: styles['iconbutton_type_info'],
    },
    size: {
      default: '',
      sm: styles['iconbutton_size_sm'],
      xs: styles['iconbutton_size_xs'],
    },
  },
  defaultVariants: {
    type: 'primary',
    size: 'default',
  },
});

export interface IconButtonFrameProps extends Omit<IconButtonProps, 'icon'> {
  /** The accessible name when the consumer gives no `aria-label`. */
  defaultLabel: string;
  /** The icon, already rendered. */
  children: ReactNode;
}

/** The button of `IconButton` and `IconButtonLite`, around an icon. */
export const IconButtonFrame = forwardRef<HTMLButtonElement, IconButtonFrameProps>(
  (
    {
      type = 'primary',
      htmlType = 'button',
      size,
      disabled,
      className,
      'aria-label': ariaLabel,
      defaultLabel,
      children,
      ...props
    },
    ref
  ) => (
    <button
      aria-label={ariaLabel || defaultLabel}
      {...props}
      type={htmlType}
      className={cn(iconButtonVariants({ type, size }), className)}
      disabled={disabled}
      ref={ref}
    >
      {children}
    </button>
  )
);

IconButtonFrame.displayName = 'IconButtonFrame';
