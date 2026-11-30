import {
  Badge,
  BadgeProps,
  DismissibleBadge,
  NonDismissibleBadge,
} from '@/components/Badge';
import { MouseEvent, useEffect, useId, useState } from 'react';
import ReactSortableModule from 'react-sortablejs/dist/index.js';
import type { ItemInterface } from 'react-sortablejs';
const { ReactSortable } = ReactSortableModule;

import { SelectItemProps } from './common/types';
import styles from './MultiSelectValue.module.css';

interface MultiSelectValueProps {
  selectedValues: readonly string[];
  valueNode: Map<string, SelectItemProps>;
  onChange: (selectedValues: string[]) => void;
  onSelect: (selectedValue: string) => void;
  sortable: boolean;
  disabled: boolean;
}

export const MultiSelectValue = ({
  selectedValues,
  valueNode,
  onChange,
  sortable,
  onSelect,
  disabled,
}: MultiSelectValueProps) => {
  const id = useId();
  const [values, setValues] = useState<ItemInterface[]>(
    selectedValues.map(value => ({
      id: `multi-select-${id}-${value}`,
      value,
    }))
  );
  useEffect(() => {
    setValues(
      selectedValues.map(value => ({
        id: `multi-select-${id}-${value}`,
        value,
      }))
    );
  }, [id, selectedValues]);
  if (selectedValues.length === 0) {
    return null;
  }

  return (
    <ReactSortable
      className={styles['badge-list']}
      disabled={!sortable}
      list={values}
      setList={setValues}
      onEnd={e => {
        const { newDraggableIndex, oldDraggableIndex } = e;
        if (
          typeof newDraggableIndex === 'number' &&
          typeof oldDraggableIndex === 'number' &&
          oldDraggableIndex !== newDraggableIndex
        ) {
          const nextValues = [...selectedValues];
          nextValues[oldDraggableIndex] = selectedValues[newDraggableIndex];
          nextValues[newDraggableIndex] = selectedValues[oldDraggableIndex];
          onChange(nextValues);
        }
      }}
      revertOnSpill
    >
      {selectedValues.map(value => {
        const nodeProps = valueNode.get(value) ?? { children: value, value: value };
        let otherProps: BadgeProps = {
          text: nodeProps.label ?? nodeProps.children,
          icon: nodeProps?.icon,
          iconDir: nodeProps?.iconDir,
        } as NonDismissibleBadge;
        if (!disabled && !nodeProps.disabled) {
          otherProps = {
            ...otherProps,
            dismissible: true,
            // The badges render inside the trigger button.
            closeElement: 'span',
            onClose: (e: MouseEvent<HTMLOrSVGElement>) => {
              e.preventDefault();
              e.stopPropagation();
              onSelect(nodeProps.value);
            },
          } as DismissibleBadge;
        }
        return (
          <Badge
            className={styles['multi-select-badge']}
            key={`multi-select-${id}-${value}`}
            size="sm"
            state={disabled ? 'disabled' : 'default'}
            {...otherProps}
          />
        );
      })}
    </ReactSortable>
  );
};
