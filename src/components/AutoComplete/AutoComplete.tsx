import {
  Children,
  FunctionComponent,
  HTMLAttributes,
  KeyboardEventHandler,
  MouseEventHandler,
  ReactNode,
  forwardRef,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
  type PopoverProps as SdkPopoverProps,
} from '@ui-sdk/react/popover';
import { mergeProps } from '@ui-sdk/react/primitive';

import { HorizontalDirection } from '@/types';
import { cn } from '@/lib/cva';
import { SearchField } from '@/components/SearchField';
import { Separator } from '@/components/Separator';
import { Icon, type ImageName } from '@/components/Icon';
import { GenericMenuItem } from '@/components/GenericMenu';
import { IconWrapper } from '@/components/IconWrapper';
import { getTextFromNodes } from '@/lib/getTextFromNodes';
import { mergeRefs } from '@/utils/mergeRefs';
import { useResolvedPortalContainer } from '@/providers/PortalContext';

import { useOption, useSearch } from './useOption';
import { OptionContext } from './OptionContext';
import styles from './AutoComplete.module.css';

type DivProps = HTMLAttributes<HTMLDivElement>;
interface SelectItemComponentProps extends Omit<
  DivProps,
  'disabled' | 'onSelect' | 'value' | 'children'
> {
  separator?: boolean;
  disabled?: boolean;
  onSelect?: (value: string) => void;
  value: string;
  icon?: ImageName;
  iconDir?: HorizontalDirection;
}

type SelectItemChildren = {
  children: ReactNode;
  label?: never;
};

type SelectItemLabel = {
  children?: never;
  label: ReactNode;
};
export interface SelectGroupProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'heading'
> {
  heading: ReactNode;
  value?: never;
  onSelect?: never;
}
export interface SelectOptionItem extends Omit<SelectItemProps, 'children' | 'label'> {
  heading?: never;
  label: ReactNode;
  [key: `data-${string}`]: string;
}

interface SelectGroupOptionItem extends Omit<SelectGroupProps, 'children' | 'label'> {
  options: readonly SelectOptionItem[];
  label?: never;
  [key: `data-${string}`]: string;
}

export type AutoCompleteOptionListItem = SelectGroupOptionItem | SelectOptionItem;

export type SelectItemProps = SelectItemComponentProps &
  (SelectItemChildren | SelectItemLabel);
type SelectOptionType = {
  options: readonly AutoCompleteOptionListItem[];
  children?: never;
};

type SelectChildrenType = {
  children: ReactNode;
  options?: never;
};

type SelectOptionProp = SelectOptionType | SelectChildrenType;

/** The popover root props the AutoComplete types have always exposed. */
interface AutoCompletePopoverProps {
  children?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  modal?: boolean;
}

interface Props
  extends
    AutoCompletePopoverProps,
    Omit<DivProps, 'onChange' | 'dir' | 'onSelect' | 'children'> {
  onSelect?: (value: string) => void;
  value?: string;
  placeholder?: string;
  onOpenChange?: (open: boolean) => void;
  label?: ReactNode;
  container?: HTMLElement | null;
  error?: ReactNode;
  disabled?: boolean;
  dir?: 'start' | 'end';
  orientation?: 'horizontal' | 'vertical';
  /** @deprecated Has no effect: AutoComplete never implemented option creation. */
  allowCreateOption?: boolean;
}
type SelectItemObject = {
  disabled?: boolean;
  value: string;
  title: string;
  heading?: string;
};

export type AutoCompleteProps = (SelectOptionType & Props) | (SelectChildrenType & Props);

// The popover root renders no DOM node (it is a context provider), so the styling
// that previously lived on `styled(Root)` never applied — the visible popover
// chrome comes from `.select-list` below. Kept as a bare root re-export so the
// public `SelectPopoverRoot` export is preserved.
export const SelectPopoverRoot = Popover;

// The trigger wraps the search field instead of being a button. Keep the button
// `type` off it, and keep its key handling (Enter and Space press it, Tab moves
// into the popup) away from the field.
const withoutButtonBehavior = (props: Record<string, unknown>) =>
  Object.fromEntries(
    Object.entries(props).filter(([key]) => key !== 'type' && key !== 'onKeyDown')
  );

type OpenChangeHandler = NonNullable<SdkPopoverProps['onOpenChange']>;

type CallbackProps = SelectItemObject & {
  nodeProps: SelectItemProps;
};

const childrenToComboboxItemArray = (
  children: ReactNode,
  callback: (props: CallbackProps) => void,
  heading?: string
): SelectItemObject[] => {
  return Children.toArray(children).flatMap(child => {
    if (
      isValidElement<{
        children?: ReactNode;
        heading?: ReactNode;
        value?: string;
        disabled?: boolean;
      }>(child) &&
      child &&
      typeof child === 'object'
    ) {
      const type = child.type as FunctionComponent;
      if (type.displayName === 'AutoComplete.Group') {
        const groupChildren = child.props.children;
        return childrenToComboboxItemArray(
          groupChildren,
          callback,
          getTextFromNodes(child.props.heading).toLowerCase()
        );
      } else if (type.displayName === 'AutoComplete.Item') {
        const title = getTextFromNodes(child).toLowerCase();
        const value = child.props.value as string;
        const disabled = child.props.disabled;
        callback({
          disabled,
          value,
          title,
          heading,
          nodeProps: child.props as SelectItemProps,
        });
        return {
          disabled,
          value,
          title,
          heading,
        };
      } else if ('props' in child && child.props.children) {
        return childrenToComboboxItemArray(child.props.children, callback, heading);
      }
    }
    return [];
  });
};
export const AutoComplete = ({
  onSelect: onSelectProp,
  options,
  children,
  onOpenChange: onOpenChangeProp,
  disabled,
  value = '',
  placeholder = 'Search',
  container,
  // eslint-disable-next-line @typescript-eslint/no-deprecated -- kept in the type for compatibility; destructured only to keep it off the DOM
  allowCreateOption,
  ...props
}: AutoCompleteProps) => {
  // Declared on the props but never implemented. Taken out of `props` so it is
  // not spread through SearchField onto the <input>.
  void allowCreateOption;

  const defaultId = useId();
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const portalContainer = useResolvedPortalContainer(container);
  const [highlighted, setHighlighted] = useState<string | undefined>();
  const visibleList = useRef<string[]>([]);
  const navigatable = useRef<string[]>([]);
  const valueNode = useRef<Map<string, SelectItemProps>>(new Map());
  const [list, setList] = useState<SelectItemObject[]>([]);
  const updateElements = useCallback(
    ({ disabled, value, title, heading, nodeProps }: CallbackProps) => {
      if (title.includes(search) || heading?.includes(search)) {
        visibleList.current.push(value);
        if (!disabled) {
          navigatable.current.push(value);
        }
      }
      valueNode.current.set(value, nodeProps);
    },
    [search]
  );

  const onFocus = () => {
    inputRef.current?.focus();
  };

  const onOpenChange = useCallback(
    (open: boolean) => {
      const newOpen = open && !disabled;
      setOpen(newOpen);
      if (typeof onOpenChangeProp === 'function') {
        onOpenChangeProp(newOpen);
      }
    },
    [disabled, onOpenChangeProp]
  );

  const onSelect = useCallback(
    (value: string) => {
      onOpenChange(false);
      if (typeof onSelectProp === 'function') {
        onSelectProp(value);
      }
    },
    [onSelectProp, onOpenChange]
  );

  const onUpdateSearch = useCallback(
    (search: string) => {
      setSearch(search);
      let hasHighlightedValue = false;
      const visibleItemsList: string[] = [];
      const navigatableList: string[] = [];
      const searchLowerCase = search.toLowerCase();
      list.forEach(item => {
        if (
          item.title.includes(searchLowerCase) ||
          item.heading?.includes(searchLowerCase)
        ) {
          if (item.value === highlighted) {
            hasHighlightedValue = true;
          }
          visibleItemsList.push(item.value);
          if (!item.disabled) {
            navigatableList.push(item.value);
          }
        }
      });
      navigatable.current = navigatableList;
      visibleList.current = visibleItemsList;
      if (!hasHighlightedValue) {
        setHighlighted(navigatableList[0] ?? null);
      }
    },
    [highlighted, list]
  );

  const updateList = useCallback(
    (children?: ReactNode, options?: readonly AutoCompleteOptionListItem[]) => {
      const lowerCasedSearch = search.toLowerCase();
      if (options) {
        setList(
          options.flatMap(option => {
            if ('options' in option) {
              const heading = getTextFromNodes(option.heading).toLowerCase();
              return (option.options ?? []).map(item => {
                valueNode.current.set(item.value, item);
                const title = getTextFromNodes(item.label).toLowerCase();
                if (
                  title.includes(lowerCasedSearch) ||
                  heading?.includes(lowerCasedSearch)
                ) {
                  visibleList.current.push(item.value);
                  if (!item.disabled) {
                    navigatable.current.push(item.value);
                  }
                }
                return {
                  heading,
                  disabled: item.disabled,
                  value: item.value,
                  title,
                };
              });
            } else {
              valueNode.current.set(option.value, option);
              const title = getTextFromNodes(option.label).toLowerCase();
              if (title.includes(lowerCasedSearch)) {
                visibleList.current.push(option.value);
                if (!option.disabled) {
                  navigatable.current.push(option.value);
                }
              }
              return {
                disabled: option.disabled,
                value: option.value,
                title: getTextFromNodes(option.label),
              };
            }
          })
        );
      } else if (children) {
        setList(childrenToComboboxItemArray(children, updateElements));
      }
    },
    [disabled, search, updateElements]
  );

  useEffect(() => {
    updateList(children, options);
  }, [children, options, updateList]);

  // Typing in the closed field opens the list, so the filter the user is
  // entering is visible without a pointer.
  const onSearchChange = (nextSearch: string) => {
    onUpdateSearch(nextSearch);
    if (!open && nextSearch.length > 0) {
      onOpenChange(true);
    }
  };

  const onKeyDown: KeyboardEventHandler<HTMLInputElement> = e => {
    if (!e.defaultPrevented) {
      if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
        // Keyboard equivalent of clicking the trigger: open on the first option.
        e.preventDefault();
        setHighlighted(navigatable.current[0]);
        onOpenChange(true);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (highlighted) {
          onSelect(highlighted);
        }
      } else if (['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
        e.preventDefault();
        let nextHighlightedValue = highlighted;
        const highlightedIndex = navigatable.current.findIndex(
          value => value === highlighted
        );
        if (e.key === 'ArrowUp') {
          if (highlightedIndex === 0) {
            nextHighlightedValue = navigatable.current[navigatable.current.length - 1];
          } else {
            nextHighlightedValue = navigatable.current[highlightedIndex - 1];
          }
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (highlightedIndex === navigatable.current.length - 1) {
            nextHighlightedValue = navigatable.current[0];
          } else {
            nextHighlightedValue = navigatable.current[highlightedIndex + 1];
          }
        } else if (e.key === 'End') {
          e.preventDefault();
          nextHighlightedValue = navigatable.current[navigatable.current.length - 1];
        } else if (e.key === 'Home') {
          nextHighlightedValue = navigatable.current[0];
          e.preventDefault();
        }
        setHighlighted(nextHighlightedValue);
      }
    }
  };
  const isHidden = useCallback(
    (value?: string) => {
      return !visibleList.current.includes(value ?? '');
    },
    [visibleList]
  );

  const optionContextValue = useMemo(() => {
    return {
      search,
      updateHighlighted: setHighlighted,
      highlighted,
      isHidden,
      onSelect,
      selectedValue: value,
    };
  }, [search, highlighted, isHidden, onSelect, value]);

  const conditionalProps: Partial<SelectOptionProp> = {};
  if (options) {
    conditionalProps.options = options;
  } else {
    conditionalProps.children = children;
  }

  const onTriggerClick: MouseEventHandler<HTMLDivElement> = e => {
    if (open) {
      e.preventDefault();
      inputRef.current?.focus();
    }
  };

  const onPopoverOpenChange: OpenChangeHandler = (nextOpen, details) => {
    if (nextOpen) {
      setHighlighted(navigatable.current[0]);
    } else if (details.reason === 'focus-out') {
      // The search field lives in the trigger, outside the popup. Focus going
      // back to it is not focus leaving the autocomplete.
      const target = details.event?.target;
      if (target instanceof Node && triggerRef.current?.contains(target)) {
        details.cancel();
        return;
      }
    }
    onOpenChange(nextOpen);
  };

  const onOpenChangeComplete = (nextOpen: boolean) => {
    if (!nextOpen) {
      onUpdateSearch('');
    }
  };

  // Focus stays in the search field, which owns the keyboard, while open.
  const getSearchInput = () => inputRef.current;

  return (
    <SelectPopoverRoot
      open={open}
      onOpenChange={onPopoverOpenChange}
      onOpenChangeComplete={onOpenChangeComplete}
    >
      <PopoverTrigger
        disabled={disabled}
        data-testid="autocomplete-trigger"
        render={triggerProps => {
          const { onClick, ...divProps } = mergeProps(
            withoutButtonBehavior(triggerProps),
            { ref: triggerRef, onClick: onTriggerClick }
          );
          // `onClick` stays written out so jsx-a11y keeps seeing this div's
          // click handler instead of losing it in the spread.
          return (
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- pointer target only: the click opens the list and hands focus to the search <input> inside, which is the focusable control and opens the list itself on typing or ArrowDown/ArrowUp
            <div
              {...divProps}
              onClick={onClick}
            />
          );
        }}
      >
        <SearchField
          ref={inputRef}
          value={search}
          onChange={onSearchChange}
          onKeyDown={onKeyDown}
          disabled={disabled}
          placeholder={placeholder}
          {...props}
        />
      </PopoverTrigger>
      <PopoverContent
        className={styles['popover-content']}
        container={portalContainer}
        sideOffset={5}
        onFocus={onFocus}
        initialFocus={getSearchInput}
        finalFocus={getSearchInput}
        align="start"
      >
        <div className={styles['select-list']}>
          <div className={styles['select-list-content']}>
            <OptionContext.Provider value={optionContextValue}>
              {options && options.length > 0
                ? options.map((optionProps, index) => {
                    if ('options' in optionProps) {
                      const { options: itemList = [], ...groupProps } = optionProps;
                      return (
                        <Group
                          key={`autocomplete-${defaultId}-group-${index}`}
                          {...groupProps}
                        >
                          {itemList.map(({ label, ...itemProps }, itemIndex: number) => (
                            <Item
                              key={`autocomplete-${defaultId}-group-${index}-item-${itemIndex}`}
                              {...itemProps}
                            >
                              {label}
                            </Item>
                          ))}
                        </Group>
                      );
                    } else {
                      return (
                        <Item
                          key={`autocomplete-${defaultId}-item-${index}`}
                          {...optionProps}
                        />
                      );
                    }
                  })
                : children}
            </OptionContext.Provider>
          </div>
          {visibleList.current.length === 0 && (
            <div
              {...props}
              className={cn(styles['select-no-data-container'], props.className)}
            >
              No Options found{search.length > 0 ? ` for "${search}" ` : ''}
            </div>
          )}
        </div>
      </PopoverContent>
    </SelectPopoverRoot>
  );
};

export const Group = forwardRef<HTMLDivElement, SelectGroupProps>(
  ({ children, heading, className, ...props }, forwardedRef) => {
    useSearch();
    return (
      <div
        {...props}
        ref={mergeRefs([
          forwardedRef,
          node => {
            const hidden = node?.querySelectorAll('[cui-autocomplete-item]').length === 0;
            if (hidden) {
              node?.setAttribute('hidden', '');
            } else {
              node?.removeAttribute('hidden');
            }
            node?.setAttribute('aria-hidden', hidden.toString());
          },
        ])}
        className={cn(styles['select-group-container'], className)}
      >
        <div className={styles['select-group-name']}>{heading}</div>
        <div className={styles['select-group-content']}>{children}</div>
      </div>
    );
  }
);

Group.displayName = 'AutoComplete.Group';

export const Item = forwardRef<HTMLDivElement, SelectItemProps>(
  (
    {
      disabled = false,
      children,
      label,
      separator,
      onSelect: onSelectProp,
      value = '',
      icon,
      iconDir,
      onMouseOver: onMouseOverProp,
      ...props
    },
    forwardedRef
  ) => {
    const { highlighted, updateHighlighted, isHidden, selectedValue, onSelect } =
      useOption();
    const onSelectValue = () => {
      if (!disabled) {
        onSelect(value);
        if (typeof onSelectProp == 'function') {
          onSelectProp(value);
        }
      }
    };
    const onMouseOver: MouseEventHandler<HTMLDivElement> = e => {
      if (onMouseOverProp) {
        onMouseOverProp(e);
      }
      if (!disabled) {
        updateHighlighted(value);
      }
    };

    if (isHidden(value)) {
      return null;
    }
    const isChecked = selectedValue === value;

    return (
      <>
        <GenericMenuItem
          {...props}
          data-value={value}
          onClick={onSelectValue}
          onMouseOver={onMouseOver}
          ref={forwardedRef}
          data-state={isChecked ? 'checked' : 'unchecked'}
          data-disabled={disabled ? true : undefined}
          data-highlighted={highlighted == value ? 'true' : undefined}
          cui-autocomplete-item=""
        >
          <IconWrapper
            icon={icon}
            iconDir={iconDir}
          >
            {label ?? children}
          </IconWrapper>
          <Icon
            className={cn(
              styles['check-icon'],
              isChecked && styles['check-icon_show-check']
            )}
            name="check"
            size="sm"
          />
        </GenericMenuItem>
        {separator && <Separator size="sm" />}
      </>
    );
  }
);

Item.displayName = 'AutoComplete.Item';

AutoComplete.Group = Group;
AutoComplete.Item = Item;
