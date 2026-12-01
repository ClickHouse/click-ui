import { Title } from '@/components/Title';
import { Text, type TextAlignment } from '@/components/Text';
import { withTopBadge } from './withTopBadge';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Spacer } from '@/components/Spacer';
import { cn, cva } from '@/lib/cva';
import { openInNewTab } from '@/utils/url';
import { CardPrimaryProps } from './CardPrimary.types';
import styles from './CardPrimary.module.css';

type ContentAlignment = 'start' | 'center' | 'end';

const wrapperVariants = cva(styles.wrapper, {
  variants: {
    size: {
      sm: styles['wrapper_size_sm'],
      md: styles['wrapper_size_md'],
    },
    align: {
      start: styles['wrapper_align_start'],
      center: styles['wrapper_align_center'],
      end: styles['wrapper_align_end'],
    },
    hasShadow: {
      true: styles['wrapper_shadow'],
    },
    isSelected: {
      true: styles['wrapper_selected'],
    },
  },
  defaultVariants: {
    size: 'md',
    align: 'center',
  },
});

const headerVariants = cva(styles.header, {
  variants: {
    size: {
      sm: styles['header_size_sm'],
      md: styles['header_size_md'],
    },
    align: {
      start: styles['header_align_start'],
      center: styles['header_align_center'],
      end: styles['header_align_end'],
    },
    disabled: {
      true: styles['header_disabled'],
    },
  },
  defaultVariants: {
    size: 'md',
    align: 'center',
  },
});

const contentVariants = cva(styles.content, {
  variants: {
    size: {
      sm: styles['content_size_sm'],
      md: styles['content_size_md'],
    },
    align: {
      start: styles['content_align_start'],
      center: styles['content_align_center'],
      end: styles['content_align_end'],
    },
  },
  defaultVariants: {
    size: 'md',
    align: 'center',
  },
});

const convertCardAlignToTextAlign = (align: ContentAlignment): TextAlignment => {
  if (align === 'center') {
    return 'center';
  }
  return align === 'start' ? 'left' : 'right';
};

const Card = ({
  alignContent,
  title,
  icon,
  iconUrl,
  hasShadow = false,
  description,
  infoUrl,
  infoText,
  size,
  disabled = false,
  onButtonClick,
  isSelected,
  children,
  className,
  ...props
}: CardPrimaryProps) => {
  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    if (typeof onButtonClick === 'function') {
      onButtonClick(e);
    }
    if (infoUrl) {
      openInNewTab(infoUrl);
    }
  };

  const Component = !!infoUrl || typeof onButtonClick === 'function' ? Button : 'div';
  // The card is a Tab stop only when the consumer makes the whole card
  // interactive (a selectable card). Otherwise the stop did nothing: the
  // control inside the card is the one to reach. A consumer `tabIndex` still wins.
  const isCardInteractive =
    typeof props.onClick === 'function' || typeof props.onKeyDown === 'function';
  return (
    <div
      aria-disabled={disabled}
      tabIndex={isCardInteractive ? 0 : undefined}
      {...props}
      className={cn(
        wrapperVariants({ size, align: alignContent, hasShadow, isSelected }),
        className
      )}
    >
      {(icon || title) && (
        <div className={cn(headerVariants({ size, align: alignContent, disabled }))}>
          {iconUrl ? (
            <img
              src={iconUrl}
              alt="card icon"
              aria-hidden
            />
          ) : (
            icon && (
              <Icon
                name={icon}
                aria-hidden
              />
            )
          )}
          {title && <Title type="h3">{title}</Title>}
        </div>
      )}

      {(description || children) && (
        <div className={cn(contentVariants({ size, align: alignContent }))}>
          {description && (
            <Text
              color="muted"
              align={convertCardAlignToTextAlign(alignContent ?? 'start')}
            >
              {description}
            </Text>
          )}
          {children}
        </div>
      )}

      {size === 'sm' && <Spacer size="sm" />}

      {infoText && (
        <Component
          onClick={handleClick}
          disabled={disabled}
        >
          {infoText}
        </Component>
      )}
    </div>
  );
};

export const CardPrimary = withTopBadge<CardPrimaryProps>(Card);
