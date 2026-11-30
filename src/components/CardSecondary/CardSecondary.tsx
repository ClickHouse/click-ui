import { Badge } from '@/components/Badge';
import { Icon } from '@/components/Icon';
import { Title } from '@/components/Title';
import { Text } from '@/components/Text';
import { cn, cva } from '@/lib/cva';
import { CardSecondaryProps } from './CardSecondary.types';
import styles from './CardSecondary.module.css';

const wrapperVariants = cva(styles.wrapper, {
  variants: {
    shadow: {
      true: styles['wrapper_shadow'],
    },
  },
});

const headerLeftVariants = cva(styles.headerleft, {
  variants: {
    disabled: {
      true: styles['headerleft_disabled'],
    },
  },
});

export const CardSecondary = ({
  title,
  icon,
  iconUrl,
  badgeState,
  badgeText = '',
  hasShadow = false,
  disabled = false,
  description,
  infoUrl,
  infoText,
  infoIcon = 'chevron-right',
  infoAssetSize = 'md',
  className,
  ...props
}: CardSecondaryProps) => {
  const isInfoLink = !disabled && !!infoUrl && infoUrl.length > 0;
  const InfoComponent = isInfoLink ? 'a' : 'div';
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
      className={cn(wrapperVariants({ shadow: hasShadow }), className)}
    >
      <div className={styles.header}>
        <div className={cn(headerLeftVariants({ disabled }))}>
          {iconUrl ? (
            <img
              className={styles.customicon}
              src={iconUrl}
              alt="card icon"
              aria-hidden
            />
          ) : (
            icon && (
              <Icon
                name={icon}
                aria-hidden
                size="lg"
              />
            )
          )}
          <Title type="h3">{title}</Title>
        </div>
        {badgeText && (
          <Badge
            text={badgeText}
            state={disabled == true ? 'disabled' : badgeState}
          />
        )}
      </div>

      <div className={styles.content}>
        <Text color="muted">{description}</Text>
      </div>
      {(infoUrl || infoText) && (
        <InfoComponent
          className={styles.infolink}
          {...(isInfoLink ? { href: infoUrl } : {})}
        >
          <Text className={styles.infolink__text}>{infoText}</Text>
          <Icon
            className={styles.infolink__icon}
            size={infoAssetSize}
            name={infoIcon}
          />
        </InfoComponent>
      )}
    </div>
  );
};
