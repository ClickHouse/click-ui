# TextField

> A single-line text input with a label, error message and optional clear button.

- Import: `import { TextField } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/TextField`
- Family: Forms (Storybook `Forms/Input/TextField`)
- Source: `src/components/TextField/TextField.tsx`
- Renders these Click UI components: [IconButton](./icon-button.md), [InputWrapper](./input-wrapper.md)

## Usage

```tsx
import { TextField } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [name, setName] = useState('');
  return (
    <TextField
      label="Service name"
      placeholder="production"
      value={name}
      onChange={setName}
      error={name.length > 30 ? 'Use 30 characters or fewer.' : undefined}
    />
  );
};
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `onChange` | `(inputValue: string, e?: ChangeEvent<HTMLInputElement>) => void` | yes |  | Callback when the input value changes. |
| `className` | `string` | no |  |  |
| `clear` | `boolean` | no |  | Whether to show a clear button when the input has content. |
| `dir` | `'start' \| 'end'` | no |  | The direction/position of the label - start places label before, end places label after. |
| `disabled` | `boolean` | no |  |  |
| `endContent` | `ReactNode` | no |  | Additional content to the right of the control. |
| `error` | `ReactNode` | no |  |  |
| `label` | `ReactNode` | no |  |  |
| `labelColor` | `string` | no |  | Custom color for the label. |
| `loading` | `boolean` | no |  | Whether to show a loading spinner. |
| `orientation` | `'vertical' \| 'horizontal'` | no |  | The orientation of the label relative to the input. |
| `resize` | `'none' \| 'vertical' \| 'horizontal' \| 'both'` | no |  |  |
| `startContent` | `ReactNode` | no |  | Additional content to the left of the control. |
| `type` | `'text' \| 'email' \| 'tel' \| 'url'` | no |  | The input type - text, email, tel, or url. |
| `value` | `string` | no | `''` | The current value of the input. |
| `defaultValue` | `string \| number \| readonly string[]` | no |  | Native attribute. |
| `name` | `string` | no |  | Native attribute. |
| `placeholder` | `string` | no |  | Native attribute. |
| `readOnly` | `boolean` | no |  | Native attribute. |
| `required` | `boolean` | no |  | Native attribute. |

Also accepts the native attributes of `HTMLInputElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLInputElement`.

## Data attributes

No state data attributes.

`data-testid` values set by the component: `textfield-clear`.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLInputElement`).

## Common mistakes

- `onChange` is called with the value, not with a DOM event: `(inputValue: string, e?: ChangeEvent<HTMLInputElement>) => void`. Write `onChange={setValue}`, not `onChange={e => setValue(e.target.value)}`.
- `error` takes the message to show (`error="Name is required"`). There is no separate `errorMessage` or `helperText` prop, and `error={true}` marks the field invalid without showing any text.
- The field is controlled: pass `value` and update it in `onChange`.
- Give every field a `label`. For a field without a visible label pass `aria-label`; `placeholder` is not a label.
- `type` is limited to `text`, `email`, `tel` and `url`. Use `PasswordField`, `NumberField` or `SearchField` for the others.
