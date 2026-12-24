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
import { Anchor, Portal, PopoverProps, Content, Root } from '@radix-ui/react-popover';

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

interface Props
  extends PopoverProps, Omit<DivProps, 'onChange' | 'dir' | 'onSelect' | 'children'> {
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
  allowCreateOption?: boolean;
}
type SelectItemObject = {
  disabled?: boolean;
  value: string;
  title: string;
  heading?: string;
};

export type AutoCompleteProps = (SelectOptionType & Props) | (SelectChildrenType & Props);

// Popover.Root renders no DOM node (it is a context provider), so the styling
// that previously lived on `styled(Root)` never applied — the visible popover
// chrome comes from `.select-list` below. Kept as a bare `Root` re-export so the
// public `SelectPopoverRoot` export is preserved.
export const SelectPopoverRoot = Root;

type CallbackProps = SelectItemObject & {
  nodeProps: SelectItemProps;
};

const childrenToComboboxItemArray = (
  children: ReactNode,
  callback: (props: CallbackProps) => void,
  heading?: string
): SelectItemObject[] => {
  return Children.toArray(children).flatMap(child => {
    if (isValidElement(child) && child && typeof child === 'object') {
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
        const value = child.props.value;
        const disabled = child.props.disabled;
        callback({
          disabled,
          value,
          title,
          heading,
          nodeProps: child.props,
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
  onClick: onClickProp,
  ...props
}: AutoCompleteProps) => {
  const defaultId = useId();
  const listboxId = `${defaultId}-listbox`;
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const portalContainer = useResolvedPortalContainer(container);
  const [highlighted, setHighlighted] = useState<string | undefined>();
  const visibleList = useRef<string[]>([]);
  const navigatable = useRef<string[]>([]);
  const valueNode = useRef<Map<string, SelectItemProps>>(new Map());
  const [list, setList] = useState<SelectItemObject[]>([]);
  const optionIdMap = useMemo(
    () =>
      new Map(list.map((item, index) => [item.value, `${defaultId}-option-${index}`])),
    [list, defaultId]
  );
  const getOptionId = useCallback(
    (optionValue: string) =>
      optionIdMap.get(optionValue) ?? `${defaultId}-option-${optionValue}`,
    [optionIdMap, defaultId]
  );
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

  const onSearchChange = useCallback(
    (nextSearch: string) => {
      onUpdateSearch(nextSearch);
      if (!open && !disabled) {
        onOpenChange(true);
      }
    },
    [onUpdateSearch, open, disabled, onOpenChange]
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

  const onKeyDown: KeyboardEventHandler<HTMLInputElement> = e => {
    if (e.defaultPrevented) {
      return;
    }

    if (e.key === 'Escape') {
      if (open) {
        e.preventDefault();
        onOpenChange(false);
        inputRef.current?.focus();
      }
      return;
    }

    if (e.key === 'Enter') {
      if (open) {
        e.preventDefault();
        if (highlighted) {
          onSelect(highlighted);
        }
      }
      return;
    }

    if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
      return;
    }

    if (e.key === 'ArrowDown' && !open) {
      e.preventDefault();
      if (!disabled) {
        onOpenChange(true);
      }
      return;
    }

    if (!open) {
      return;
    }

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
      if (highlightedIndex === navigatable.current.length - 1) {
        nextHighlightedValue = navigatable.current[0];
      } else {
        nextHighlightedValue = navigatable.current[highlightedIndex + 1];
      }
    } else if (e.key === 'End') {
      nextHighlightedValue = navigatable.current[navigatable.current.length - 1];
    } else if (e.key === 'Home') {
      nextHighlightedValue = navigatable.current[0];
    }
    setHighlighted(nextHighlightedValue);
  };
  const isHidden = useCallback(
    (value?: string) => {
      return !visibleList.current.includes(value ?? '');
    },
    [visibleList]
  );

  const activeOptionId = open && highlighted ? getOptionId(highlighted) : undefined;

  const optionContextValue = useMemo(() => {
    return {
      search,
      updateHighlighted: setHighlighted,
      highlighted,
      isHidden,
      onSelect,
      selectedValue: value,
      getOptionId,
    };
  }, [search, highlighted, isHidden, onSelect, value, getOptionId]);

  const conditionalProps: Partial<SelectOptionProp> = {};
  if (options) {
    conditionalProps.options = options;
  } else {
    conditionalProps.children = children;
  }

  const listboxLabel =
    getTextFromNodes(props.label).trim() ||
    (typeof props['aria-label'] === 'string' ? props['aria-label'] : '') ||
    placeholder;

  const onFocusOutside = (
    e: CustomEvent<{
      originalEvent: FocusEvent;
    }>
  ) => {
    const triggerElement = (e.target as HTMLElement)?.closest('[role="combobox"]');
    const contentElement = (e.target as HTMLElement)?.closest(
      '[data-radix-popper-content-wrapper]'
    );

    if (triggerElement || contentElement) {
      e.preventDefault();
    }
  };

  return (
    <SelectPopoverRoot
      open={open}
      onOpenChange={onOpenChange}
    >
      <Anchor asChild>
        <SearchField
          ref={inputRef}
          {...props}
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? listboxId : undefined}
          aria-autocomplete="list"
          aria-activedescendant={activeOptionId}
          value={search}
          onChange={onSearchChange}
          onClick={e => {
            onClickProp?.(e);
            if (!open && !disabled) {
              onOpenChange(true);
            }
          }}
          onKeyDown={onKeyDown}
          disabled={disabled}
          placeholder={placeholder}
          data-testid="autocomplete-trigger"
        />
      </Anchor>
      <Portal container={portalContainer}>
        <Content
          id={listboxId}
          role="listbox"
          aria-label={listboxLabel}
          className={styles['popover-content']}
          sideOffset={5}
          onFocus={onFocus}
          onCloseAutoFocus={() => {
            onUpdateSearch('');
            inputRef.current?.focus();
          }}
          onOpenAutoFocus={e => {
            e.preventDefault();
            setHighlighted(navigatable.current[0]);
            inputRef.current?.focus();
          }}
          align="start"
          onPointerDownOutside={() => {
            onOpenChange(false);
          }}
          onFocusOutside={onFocusOutside}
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
                            {itemList.map(
                              ({ label, ...itemProps }, itemIndex: number) => (
                                <Item
                                  key={`autocomplete-${defaultId}-group-${index}-item-${itemIndex}`}
                                  {...itemProps}
                                >
                                  {label}
                                </Item>
                              )
                            )}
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
        </Content>
      </Portal>
    </SelectPopoverRoot>
  );
};

export const Group = forwardRef<HTMLDivElement, SelectGroupProps>(
  ({ children, heading, className, ...props }, forwardedRef) => {
    useSearch();
    const headingId = useId();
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
        role="group"
        aria-labelledby={headingId}
        className={cn(styles['select-group-container'], className)}
      >
        <div
          id={headingId}
          className={styles['select-group-name']}
        >
          {heading}
        </div>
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
    const {
      highlighted,
      updateHighlighted,
      isHidden,
      selectedValue,
      onSelect,
      getOptionId,
    } = useOption();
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
          id={getOptionId(value)}
          role="option"
          aria-selected={isChecked}
          aria-disabled={disabled || undefined}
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
            aria-hidden="true"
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
