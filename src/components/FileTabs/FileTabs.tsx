import {
  HTMLAttributes,
  useContext,
  Children,
  isValidElement,
  useState,
  KeyboardEvent,
  MouseEvent,
  useEffect,
  ReactNode,
  WheelEvent,
  useRef,
  CSSProperties,
} from 'react';
import { cn, cva } from '@/lib/cva';
import { Icon } from '@/components/Icon';
import { IconButton } from '@/components/IconButton';
import type { IconName } from '@/components/Icon/Icon.types';
import type { FileTabProps, FileTabsProps } from './FileTabs.types';
import { TabContext } from './TabContext';
import styles from './FileTabs.module.css';

// TODO: Check if react-sortablejs has ESM version
import ReactSortableModule from 'react-sortablejs/dist/index.js';
import type { ItemInterface } from 'react-sortablejs';
const { ReactSortable } = ReactSortableModule;

export { TabContext };

const useSelect = () => {
  const result = useContext(TabContext);
  if (!result) {
    throw new Error('Context used outside of its Provider!');
  }
  return result;
};

export const FileTabs = ({
  selectedIndex,
  children,
  onReorderTab,
  onClose: onCloseProp,
  onSelect: onSelectProp,
  list: listProp,
  setList: setListProp,
  onEnd,
  direction,
  group,
  className,
  ...props
}: FileTabsProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [list, setList] = useState<ItemInterface[]>(
    Children.map(children, (_, index) => ({
      id: `tab-element-${index}`,
    }))
  );
  useEffect(() => {
    setList(
      Children.map(children, (_, index) => ({
        id: `tab-element-${index}`,
      }))
    );
  }, [children]);

  const onClose = (index: number) => {
    onCloseProp(index);
    setList(list => {
      list.splice(index, 1);
      return [...list];
    });
  };

  const onSelect = (index: number) => () => {
    onSelectProp(index);
  };

  const value = {
    selectedIndex,
    onClose,
  };

  const tabCount = Children.count(children);
  // Roving tabindex (WAI-ARIA APG Tabs pattern): the tablist is one Tab stop,
  // on the selected tab, or on the first tab when none is selected.
  const tabStopIndex =
    typeof selectedIndex === 'number' && selectedIndex >= 0 && selectedIndex < tabCount
      ? selectedIndex
      : 0;
  const isVertical = direction === 'vertical';

  const onTabKeyDown = (index: number) => (evt: KeyboardEvent<HTMLDivElement>) => {
    // Keys pressed on the close button inside the tab belong to that button.
    if (evt.target !== evt.currentTarget) {
      return;
    }
    const tabElements = Array.from(
      evt.currentTarget.parentElement?.querySelectorAll<HTMLElement>(
        ':scope > [role="tab"]'
      ) ?? []
    );
    const focusTab = (nextIndex: number) => {
      evt.preventDefault();
      tabElements[(nextIndex + tabElements.length) % tabElements.length]?.focus();
    };
    const position = tabElements.indexOf(evt.currentTarget);

    if (evt.key === 'Enter' || evt.key === ' ') {
      evt.preventDefault();
      onSelectProp(index);
    } else if (evt.key === (isVertical ? 'ArrowDown' : 'ArrowRight')) {
      focusTab(position + 1);
    } else if (evt.key === (isVertical ? 'ArrowUp' : 'ArrowLeft')) {
      focusTab(position - 1);
    } else if (evt.key === 'Home') {
      focusTab(0);
    } else if (evt.key === 'End') {
      focusTab(tabElements.length - 1);
    } else if (evt.key === 'Delete') {
      evt.preventDefault();
      onClose(index);
    }
  };

  const onWheel = (evt: WheelEvent<HTMLDivElement>) => {
    if (ref.current) {
      ref.current.scrollLeft += evt.deltaY;
    }
  };
  return (
    <TabContext.Provider value={value}>
      <div
        ref={ref}
        onWheel={onWheel}
        role="tablist"
        aria-orientation={isVertical ? 'vertical' : 'horizontal'}
        onScroll={e => {
          e.preventDefault();
          e.stopPropagation();
        }}
        className={styles.tabs}
        style={
          {
            '--file-tabs-count-width': `${(listProp ?? list).length * 200}px`,
          } as CSSProperties
        }
      >
        <ReactSortable
          direction={direction ?? 'horizontal'}
          group={group ?? 'tabbar'}
          list={listProp ?? list}
          setList={setListProp ?? setList}
          onEnd={(evt, sortable, store) => {
            const { newDraggableIndex, oldDraggableIndex } = evt;
            if (
              typeof newDraggableIndex === 'number' &&
              typeof oldDraggableIndex === 'number' &&
              oldDraggableIndex !== newDraggableIndex
            ) {
              onReorderTab(oldDraggableIndex, newDraggableIndex);
            }
            if (typeof onEnd === 'function') {
              onEnd(evt, sortable, store);
            }
          }}
          revertOnSpill
          {...props}
          className={cn(styles['tabs-sortable'], className)}
        >
          {Children.map(children, (child, index) => (
            <div
              tabIndex={index === tabStopIndex ? 0 : -1}
              role="tab"
              aria-selected={selectedIndex === index}
              // Named by the tab text alone, so the close button inside the
              // tab is not read as part of the tab's name.
              aria-label={isValidElement(child) ? child.props.text : undefined}
              onClick={onSelect(index)}
              onKeyDown={onTabKeyDown(index)}
              key={`tab-element-${index}`}
            >
              {child}
            </div>
          ))}
        </ReactSortable>
      </div>
    </TabContext.Provider>
  );
};

const tabVariants = cva(styles.tab, {
  variants: {
    active: {
      true: styles.tab_active,
      false: styles.tab_inactive,
    },
    fixed: {
      true: styles.tab_fixed,
      false: styles['tab_full-width'],
    },
    preview: {
      true: styles.tab_preview,
      false: '',
    },
    dismissable: {
      true: styles.tab_dismissable,
      false: '',
    },
  },
  defaultVariants: {
    fixed: false,
    preview: false,
    dismissable: false,
  },
});

const Tab = ({
  text,
  index,
  icon,
  onMouseDown: onMouseDownProp,
  status = 'default',
  testId,
  preview,
  className,
  ...props
}: FileTabProps) => {
  const { selectedIndex, onClose: onCloseProp } = useSelect();
  const onMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    });
    if (typeof onMouseDownProp === 'function') {
      onMouseDownProp(e);
    }
  };

  const onClose = (e: MouseEvent<HTMLButtonElement>): void => {
    e.preventDefault();
    e.stopPropagation();
    onCloseProp(index);
  };

  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- not a control: the handler only scrolls the pressed tab into view; the interactive element is the role="tab" wrapper FileTabs renders around it, which the browser scrolls into view on keyboard focus
    <div
      onMouseDown={onMouseDown}
      data-testid={testId ? `${testId}-${index}` : undefined}
      {...props}
      className={cn(
        tabVariants({
          active: selectedIndex === index,
          preview,
          dismissable: true,
        }),
        className
      )}
    >
      <div className={styles['tab-content']}>
        {typeof icon === 'string' ? <Icon name={icon as IconName} /> : icon}
        <span className={styles['tab-content-text']}>{text}</span>
      </div>
      <IconButton
        className={styles['empty-button']}
        htmlType="button"
        icon="cross"
        aria-label={`Close ${text}`}
        onClick={onClose}
        data-type="close"
        data-testid={testId ? `${testId}-${index}-close` : undefined}
      />
      <div
        className={styles.indicator}
        data-indicator={status}
        data-testid={testId ? `${testId}-${index}-status` : undefined}
      />
    </div>
  );
};

Tab.displayName = 'FileTab';

FileTabs.Tab = Tab;

interface FileTabElementProps extends HTMLAttributes<HTMLDivElement> {
  icon?: IconName | ReactNode;
  active?: boolean;
  preview?: boolean;
}
export const FileTabElement = ({
  icon,
  children,
  active = false,
  preview,
  className,
  ...props
}: FileTabElementProps) => {
  return (
    <div
      {...props}
      className={cn(tabVariants({ active, preview, fixed: true }), className)}
    >
      {typeof icon === 'string' ? <Icon name={icon as IconName} /> : icon}
      {children && <span className={styles['tab-content-text']}>{children}</span>}
    </div>
  );
};
