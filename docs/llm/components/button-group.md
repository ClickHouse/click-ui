# ButtonGroup

> A row of joined toggle buttons for choosing one or several values.

- Import: `import { ButtonGroup } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/ButtonGroup`
- Family: Buttons (Storybook `Buttons/ButtonGroup`)
- Source: `src/components/ButtonGroup/ButtonGroup.tsx`

## Usage

```tsx
import { ButtonGroup } from '@clickhouse/click-ui';
import { useState } from 'react';

const options = [
  { value: 'hour', label: 'Hour' },
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
];

export const Example = () => {
  const [selected, setSelected] = useState('day');
  return (
    <ButtonGroup
      options={options}
      selected={selected}
      onClick={value => setSelected(value)}
    />
  );
};
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `options` | `readonly ButtonGroupElementProps[]` | yes |  |  |
| `defaultSelected` | `SelectionValue` | no |  |  |
| `fillWidth` | `boolean` | no | `false` |  |
| `iconOnly` | `boolean` | no | `false` |  |
| `multiple` | `boolean` | no | `false` |  |
| `onClick` | `(value: string, selected: SelectionValue) => void` | no |  |  |
| `selected` | `SelectionValue` | no |  |  |
| `type` | `'default' \| 'borderless'` | no | `'default'` |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

## Types

Types the props above refer to, as declared in the source:

```ts
interface ButtonGroupElementProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> {
  value: string;
  label?: ReactNode;
  icon?: IconName;
}

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type SelectionValue = string | Set<string>;

type ButtonGroupType = 'default' | 'borderless';
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLDivElement`).

## Common mistakes

- It is a selection control, not a toolbar of unrelated actions: `onClick(value, selected)` reports the pressed option and the new selection.
- With `multiple`, `selected` is a `Set<string>`.
