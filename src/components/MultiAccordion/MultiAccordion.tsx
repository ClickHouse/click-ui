import {
  Accordion as SdkAccordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@ui-sdk/react/accordion';
import type { AssetSize } from '@/types';
import { Icon, type IconName } from '@/components/Icon';

import { Container } from '@/components/Container';
import { Spacer } from '@/components/Spacer';
import { Text } from '@/components/Text';
import {
  ComponentPropsWithoutRef,
  createContext,
  KeyboardEvent,
  MouseEventHandler,
  ReactElement,
  ReactNode,
  useContext,
  useId,
} from 'react';
import { handleAccordionKeyDown } from '@/components/Accordion/accordionKeyboard';
import { SizeType as SpacerSizeType } from '@/components/Spacer';
import { cn, cva } from '@/lib/cva';
import type {
  Color,
  MarkAsCompletedFunctionType,
  MultiAccordionMultipleProps,
  MultiAccordionProps,
  MultiAccordionSingleProps,
  Size,
} from './MultiAccordion.types';
import styles from './MultiAccordion.module.css';

interface MultiAccordionContextProps {
  size: Size;
  fillWidth: boolean;
  showBorder: boolean;
  showCheck: boolean;
  markAsCompleted?: MarkAsCompletedFunctionType;
}

const MultiAccordionContext = createContext<MultiAccordionContextProps>({
  size: 'md',
  fillWidth: true,
  showBorder: true,
  showCheck: false,
});

const rootVariants = cva(styles['multi-accordion'], {
  variants: {
    fillWidth: {
      true: styles['multi-accordion_fill-width'],
      false: '',
    },
    gap: {
      none: styles['multi-accordion_gap_none'],
      xxs: styles['multi-accordion_gap_xxs'],
      xs: styles['multi-accordion_gap_xs'],
      sm: styles['multi-accordion_gap_sm'],
      md: styles['multi-accordion_gap_md'],
      lg: styles['multi-accordion_gap_lg'],
      xl: styles['multi-accordion_gap_xl'],
      xxl: styles['multi-accordion_gap_xxl'],
    },
  },
  defaultVariants: {
    fillWidth: true,
    gap: 'md',
  },
});

/** Click UI's single type keeps one string value; UI SDK always lists the open items. */
const toOpenItems = (value: string | undefined) =>
  value === undefined ? undefined : value ? [value] : [];

const getSingleProps = ({
  type,
  collapsible = false,
  value,
  defaultValue,
  onValueChange,
  ...delegated
}: Omit<MultiAccordionSingleProps, 'className' | 'orientation'>) => ({
  ...delegated,
  multiple: type !== 'single',
  collapsible,
  value: toOpenItems(value),
  defaultValue: toOpenItems(defaultValue),
  onValueChange: (openItems: string[]) => onValueChange?.(openItems[0] ?? ''),
});

const getMultipleProps = ({
  type,
  onValueChange,
  ...delegated
}: Omit<MultiAccordionMultipleProps, 'className' | 'orientation'>) => ({
  ...delegated,
  multiple: type === 'multiple',
  onValueChange: (openItems: string[]) => onValueChange?.(openItems),
});

export const MultiAccordion = ({
  size = 'md',
  children,
  fillWidth = true,
  showCheck = false,
  showBorder = true,
  gap = 'md',
  markAsCompleted,
  className,
  orientation = 'vertical',
  onKeyDown,
  ...delegated
}: MultiAccordionProps) => {
  const contextValue = {
    size,
    fillWidth,
    showBorder,
    showCheck,
    markAsCompleted,
  };

  return (
    <SdkAccordion
      data-orientation={orientation}
      {...(delegated.type === 'multiple'
        ? getMultipleProps(delegated)
        : getSingleProps(delegated))}
      onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
        onKeyDown?.(event);
        handleAccordionKeyDown(event, { orientation, dir: delegated.dir });
      }}
      className={cn(rootVariants({ fillWidth, gap }), className)}
    >
      <MultiAccordionContext.Provider value={contextValue}>
        {children}
      </MultiAccordionContext.Provider>
    </SdkAccordion>
  );
};
interface MultiAccordionItemProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  /** Identifies the item in the accordion's value. */
  value: string;
  /** Stops the item from opening or closing. */
  disabled?: boolean;
  /** Header content. */
  title: ReactNode;
  color?: Color;
  /** Icon shown next to the title. */
  icon?: IconName;
  iconSize?: AssetSize;
  /** Space between the header and the content. */
  gap?: SpacerSizeType;
  isCompleted?: boolean;
}

const itemVariants = cva(styles['multi-accordion__item'], {
  variants: {
    showBorder: {
      true: '',
      false: styles['multi-accordion__item_no-border'],
    },
    fillWidth: {
      true: styles['multi-accordion__item_fill-width'],
      false: '',
    },
  },
  defaultVariants: {
    showBorder: true,
    fillWidth: true,
  },
});

const triggerVariants = cva(styles['multi-accordion__trigger'], {
  variants: {
    size: {
      none: styles['multi-accordion__trigger_size_none'],
      sm: styles['multi-accordion__trigger_size_sm'],
      md: styles['multi-accordion__trigger_size_md'],
      lg: styles['multi-accordion__trigger_size_lg'],
    },
    font: {
      sm: styles['multi-accordion__trigger_font_sm'],
      md: styles['multi-accordion__trigger_font_md'],
      lg: styles['multi-accordion__trigger_font_lg'],
    },
    color: {
      default: styles['multi-accordion__trigger_color_default'],
      link: styles['multi-accordion__trigger_color_link'],
    },
  },
  defaultVariants: {
    size: 'md',
    font: 'md',
    color: 'default',
  },
});

const statusVariants = cva(styles['multi-accordion__status'], {
  variants: {
    size: {
      none: styles['multi-accordion__status_size_none'],
      sm: styles['multi-accordion__status_size_sm'],
      md: styles['multi-accordion__status_size_md'],
      lg: styles['multi-accordion__status_size_lg'],
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

const contentVariants = cva(styles['multi-accordion__content'], {
  variants: {
    size: {
      none: styles['multi-accordion__content_padding_none'],
      sm: styles['multi-accordion__content_padding_sm'],
      md: styles['multi-accordion__content_padding_md'],
      lg: styles['multi-accordion__content_padding_lg'],
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

const MultiAccordionItem = ({
  value,
  title,
  color,
  icon,
  iconSize,
  gap,
  children,
  isCompleted = false,
  className,
  ...props
}: MultiAccordionItemProps): ReactElement => {
  const { fillWidth, size, showBorder, showCheck, markAsCompleted } =
    useContext(MultiAccordionContext);

  const titleId = useId();
  const isCheckInteractive = showCheck && typeof markAsCompleted === 'function';

  const onClickStatus: MouseEventHandler<HTMLButtonElement> = () => {
    void markAsCompleted?.(value);
  };

  const customSize = size === 'none' ? 'sm' : size;

  const statusIcon = (
    <Icon
      className={cn(
        styles['multi-accordion__status-icon'],
        isCompleted && styles['multi-accordion__status-icon_completed']
      )}
      name={isCompleted ? 'check-in-circle' : 'circle'}
      size={iconSize ?? customSize}
      data-icon="accordion-status"
    />
  );

  return (
    <AccordionItem
      value={value}
      {...props}
      className={cn(itemVariants({ showBorder, fillWidth }), className)}
    >
      <div className={styles['multi-accordion__header']}>
        <AccordionTrigger
          className={triggerVariants({
            size,
            font: customSize,
            color: color ?? 'default',
          })}
        >
          <div className={styles['multi-accordion__icons-wrapper']}>
            <div className={styles['multi-accordion__icon-wrapper']}>
              <Icon
                name="chevron-right"
                size={iconSize ?? customSize}
                aria-hidden="true"
              />
            </div>
            {icon ? (
              <Icon
                name={icon}
                size={iconSize ?? customSize}
              />
            ) : null}
          </div>
          <Container
            isResponsive={false}
            gap="sm"
            alignItems="center"
            fillWidth
            justifyContent="space-between"
            component="span"
            overflow="hidden"
          >
            <Text
              id={titleId}
              className={styles['multi-accordion__title']}
              component="span"
              size={customSize}
              fillWidth={fillWidth}
            >
              {title}
            </Text>
            {showCheck &&
              (isCheckInteractive ? (
                // Keeps the room of the check, which is a button of its own
                // next to the trigger: a button cannot hold another button.
                <span
                  className={styles['multi-accordion__status-placeholder']}
                  aria-hidden="true"
                >
                  {statusIcon}
                </span>
              ) : (
                <span
                  className={styles['multi-accordion__status-text']}
                  role="img"
                  aria-label={isCompleted ? 'Completed' : 'Not completed'}
                  data-testid="accordion-status-icon"
                >
                  {statusIcon}
                </span>
              ))}
          </Container>
        </AccordionTrigger>
        {isCheckInteractive && (
          <button
            type="button"
            className={statusVariants({ size })}
            aria-label={isCompleted ? 'Completed' : 'Mark as completed'}
            aria-describedby={titleId}
            onClick={onClickStatus}
            data-testid="accordion-status-icon"
          >
            {statusIcon}
          </button>
        )}
      </div>
      <AccordionPanel className={contentVariants({ size })}>
        <Spacer size={gap} />
        {children}
      </AccordionPanel>
    </AccordionItem>
  );
};

MultiAccordionItem.displayName = 'MultiAccordion.Item';
MultiAccordion.Item = MultiAccordionItem;
