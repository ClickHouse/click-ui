import { forwardRef } from 'react';
import { Icon } from '@/components/Icon';
import { getIconLabel, useDevWarning } from '@/components/Icon/iconLabel';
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

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      type = 'primary',
      htmlType = 'button',
      icon,
      size,
      disabled,
      className,
      'aria-label': ariaLabel,
      ...props
    },
    ref
  ) => {
    const iconName = icon ? icon.toString() : 'unknown icon';
    const hasName = Boolean(ariaLabel || props['aria-labelledby'] || props.title);
    // Last resort only: the icon's token name, as words, says what the glyph
    // is, not what the button does.
    const fallbackLabel = getIconLabel(iconName);

    useDevWarning(
      hasName
        ? undefined
        : `IconButton: the "${iconName}" icon button has no accessible name. Pass \`aria-label\`, \`aria-labelledby\` or \`title\`; falling back to "${fallbackLabel}".`
    );

    return (
      <button
        aria-label={ariaLabel || (hasName ? undefined : fallbackLabel)}
        {...props}
        type={htmlType}
        className={cn(iconButtonVariants({ type, size }), className)}
        disabled={disabled}
        ref={ref}
      >
        <Icon
          name={icon}
          size="sm"
        />
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';
