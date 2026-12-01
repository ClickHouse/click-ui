# SearchField

> A search input with a search icon and a clear button.

- Import: `import { SearchField } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/SearchField`
- Family: Forms (Storybook `Forms/Input/SearchField`)
- Source: `src/components/SearchField/SearchField.tsx`
- Renders these Click UI components: [TextField](./text-field.md)

## Usage

```tsx
import { SearchField } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [query, setQuery] = useState('');
  return (
    <SearchField
      aria-label="Search tables"
      placeholder="Search tables"
      value={query}
      onChange={setQuery}
    />
  );
};
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `onChange` | `(inputValue: string, e?: ChangeEvent<HTMLInputElement>) => void` | yes |  | Callback when the input value changes. |
| `className` | `string` | no |  |  |
| `clear` | `boolean` | no | `true` | Whether to show a clear button when the input has content. |
| `dir` | `'start' \| 'end'` | no |  | The direction/position of the label - start places label before, end places label after. |
| `disabled` | `boolean` | no |  |  |
| `error` | `ReactNode` | no |  |  |
| `isFilter` | `boolean` | no | `false` |  |
| `label` | `ReactNode` | no |  |  |
| `labelColor` | `string` | no |  | Custom color for the label. |
| `loading` | `boolean` | no |  | Whether to show a loading spinner. |
| `orientation` | `'vertical' \| 'horizontal'` | no |  | The orientation of the label relative to the input. |
| `resize` | `'none' \| 'vertical' \| 'horizontal' \| 'both'` | no |  |  |
| `value` | `string` | no |  | The current value of the input. |
| `defaultValue` | `string \| number \| readonly string[]` | no |  | Native attribute. |
| `name` | `string` | no |  | Native attribute. |
| `placeholder` | `string` | no |  | Native attribute. |
| `readOnly` | `boolean` | no |  | Native attribute. |
| `required` | `boolean` | no |  | Native attribute. |

Also accepts the native attributes of `HTMLInputElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLInputElement`.

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLInputElement`).

## Common mistakes

- `onChange` is called with the value, not with a DOM event: `(inputValue: string, e?: ChangeEvent<HTMLInputElement>) => void`. Write `onChange={setValue}`, not `onChange={e => setValue(e.target.value)}`.
- `error` takes the message to show (`error="Name is required"`). There is no separate `errorMessage` or `helperText` prop, and `error={true}` marks the field invalid without showing any text.
- The field is controlled: pass `value` and update it in `onChange`.
- Without a visible `label`, pass `aria-label`; `placeholder` is not a label.
- It only reports the text. Filtering the list is up to you.
