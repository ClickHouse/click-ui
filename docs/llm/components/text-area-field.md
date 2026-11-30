# TextAreaField

> A multi-line text input with a label and error message.

- Import: `import { TextAreaField } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/TextAreaField`
- Family: Forms (Storybook `Forms/Input/TextArea`)
- Source: `src/components/TextAreaField/TextAreaField.tsx`
- Renders these Click UI components: [InputWrapper](./input-wrapper.md)

## Usage

```tsx
import { TextAreaField } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [notes, setNotes] = useState('');
  return (
    <TextAreaField
      label="Notes"
      rows={4}
      value={notes}
      onChange={setNotes}
    />
  );
};
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `onChange` | `(inputValue: string, e?: ChangeEvent<HTMLTextAreaElement>) => void` | yes |  | Callback when the textarea value changes. |
| `className` | `string` | no |  |  |
| `dir` | `'start' \| 'end'` | no |  | The direction/position of the label - start places label before, end places label after. |
| `disabled` | `boolean` | no |  |  |
| `error` | `ReactNode` | no |  |  |
| `label` | `ReactNode` | no |  |  |
| `labelColor` | `string` | no |  |  |
| `orientation` | `'vertical' \| 'horizontal'` | no |  | The orientation of the label relative to the input. |
| `resize` | `'none' \| 'vertical' \| 'horizontal' \| 'both'` | no |  |  |
| `rows` | `number` | no |  | Number of visible text rows. |
| `value` | `string` | no | `''` | The current value of the textarea. |
| `defaultValue` | `string \| number \| readonly string[]` | no |  | Native attribute. |
| `name` | `string` | no |  | Native attribute. |
| `placeholder` | `string` | no |  | Native attribute. |
| `readOnly` | `boolean` | no |  | Native attribute. |
| `required` | `boolean` | no |  | Native attribute. |

Also accepts the native attributes of `HTMLTextAreaElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLTextAreaElement`.

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLTextAreaElement`).

## Common mistakes

- `onChange` is called with the value, not with a DOM event: `(inputValue: string, e?: ChangeEvent<HTMLTextAreaElement>) => void`. Write `onChange={setValue}`, not `onChange={e => setValue(e.target.value)}`.
- `error` takes the message to show (`error="Name is required"`). There is no separate `errorMessage` or `helperText` prop, and `error={true}` marks the field invalid without showing any text.
- The field is controlled: pass `value` and update it in `onChange`.
- Give every field a `label`. For a field without a visible label pass `aria-label`; `placeholder` is not a label.
