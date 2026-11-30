import { forwardRef, useCallback, useState } from 'react';
import { Icon } from '@/components/Icon';
import { getIconLabel, useDevWarning } from '@/components/Icon/iconLabel';
import { cn, cva } from '@/lib/cva';
import { ButtonGroupProps, SelectionValue } from './ButtonGroup.types';
import styles from './ButtonGroup.module.css';

const wrapperVariants = cva(styles.buttongroup, {
  variants: {
    type: {
      default: styles['buttongroup_type_default'],
      borderless: styles['buttongroup_type_borderless'],
    },
    fillWidth: {
      true: styles['buttongroup_fillwidth'],
    },
  },
  defaultVariants: { type: 'default' },
});

const buttonVariants = cva(styles.button, {
  variants: {
    type: {
      default: styles['button_type_default'],
      borderless: styles['button_type_borderless'],
    },
    iconOnly: {
      true: '',
      false: '',
    },
    fillWidth: {
      true: styles['button_fillwidth'],
    },
  },
  compoundVariants: [
    {
      iconOnly: true,
      type: 'default',
      class: styles['button_icon-only_default'],
    },
    {
      iconOnly: true,
      type: 'borderless',
      class: styles['button_icon-only_borderless'],
    },
  ],
  defaultVariants: { type: 'default', iconOnly: false },
});

const normalizeToSet = (value: SelectionValue | undefined): Set<string> => {
  if (value === undefined) {
    return new Set();
  }
  if (value instanceof Set) {
    return new Set(value);
  }
  return new Set([value]);
};

const isValueSelected = (value: string, selection: Set<string>): boolean => {
  return selection.has(value);
};

export const ButtonGroup = forwardRef<HTMLDivElement, ButtonGroupProps>(
  (
    {
      options,
      selected,
      defaultSelected,
      fillWidth = false,
      onClick,
      type = 'default',
      iconOnly = false,
      multiple = false,
      className,
      ...props
    },
    ref
  ) => {
    const [internalSelection, setInternalSelection] = useState<Set<string>>(() =>
      normalizeToSet(defaultSelected)
    );

    // Use `selected` if the parent needs to own
    // or sync the selection state management (controlled
    // by consumer app)
    // Use `defaultSelected` if the component can manage
    // its own state independently (uncontrolled)
    const isControlled = selected !== undefined;
    const currentSelection = isControlled ? normalizeToSet(selected) : internalSelection;

    const onButtonGroupClickCommonHandler = useCallback(
      (value: string) => {
        let newSelection: Set<string>;

        if (multiple) {
          newSelection = new Set(currentSelection);
          if (newSelection.has(value)) {
            newSelection.delete(value);
          } else {
            newSelection.add(value);
          }
        } else {
          newSelection = new Set([value]);
        }

        if (!isControlled) {
          setInternalSelection(newSelection);
        }

        // WARN: Single mode returns string
        // while multiple mode returns Set (DS)
        onClick?.(value, multiple ? newSelection : value);
      },
      [currentSelection, multiple, isControlled, onClick]
    );

    // An icon-only option needs a name of its own; its icon's token name, as
    // words, is only a last resort.
    const unnamedIcons = iconOnly
      ? options
          .filter(
            option =>
              option.icon &&
              !option['aria-label'] &&
              !option['aria-labelledby'] &&
              !option.title
          )
          .map(option => `"${option.icon}"`)
          .join(', ')
      : '';

    useDevWarning(
      unnamedIcons
        ? `ButtonGroup: icon-only options have no accessible name (${unnamedIcons}). Pass \`aria-label\` on each option; falling back to the icon name.`
        : undefined
    );

    const buttons = options.map(
      ({
        value,
        label,
        icon,
        className: optionClassName,
        'aria-label': ariaLabel,
        ...buttonProps
      }) => {
        const isActive = isValueSelected(value, currentSelection);
        const needsFallbackLabel =
          iconOnly &&
          !!icon &&
          !ariaLabel &&
          !buttonProps['aria-labelledby'] &&
          !buttonProps.title;

        return (
          <button
            key={value}
            type="button"
            className={cn(buttonVariants({ type, iconOnly, fillWidth }), optionClassName)}
            aria-pressed={isActive}
            onClick={() => onButtonGroupClickCommonHandler(value)}
            {...buttonProps}
            aria-label={needsFallbackLabel ? getIconLabel(icon) : ariaLabel}
          >
            {iconOnly && icon ? (
              <span
                className={cn(
                  styles.button__icon,
                  type === 'borderless' && styles['button__icon_height_line']
                )}
              >
                <Icon
                  name={icon}
                  size="sm"
                />
              </span>
            ) : (
              label
            )}
          </button>
        );
      }
    );

    return (
      <div
        ref={ref}
        {...props}
        className={cn(wrapperVariants({ type, fillWidth }), className)}
        role="group"
      >
        {buttons}
      </div>
    );
  }
);

ButtonGroup.displayName = 'ButtonGroup';
