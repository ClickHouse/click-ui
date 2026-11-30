# PasswordField

> A password input with a label, error message and a show or hide button.

- Import: `import { PasswordField } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/PasswordField`
- Family: Forms (Storybook `Forms/Input/PasswordField`)
- Source: `src/components/PasswordField/PasswordField.tsx`
- Renders these Click UI components: [IconButton](./icon-button.md), [InputWrapper](./input-wrapper.md)

## Usage

```tsx
import { PasswordField } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [password, setPassword] = useState('');
  return (
    <PasswordField
      label="Password"
      value={password}
      onChange={setPassword}
    />
  );
};
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `onChange` | `(inputValue: string, e?: ChangeEvent<HTMLInputElement>) => void` | yes |  |  |
| `className` | `string` | no |  |  |
| `dir` | `'start' \| 'end'` | no |  |  |
| `disabled` | `boolean` | no |  |  |
| `error` | `ReactNode` | no |  |  |
| `label` | `ReactNode` | no |  |  |
| `labelColor` | `string` | no |  |  |
| `orientation` | `'vertical' \| 'horizontal'` | no |  |  |
| `resize` | `'none' \| 'vertical' \| 'horizontal' \| 'both'` | no |  |  |
| `type` | `'password'` | no |  |  |
| `value` | `string` | no | `''` |  |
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
- Give every field a `label`. For a field without a visible label pass `aria-label`; `placeholder` is not a label.
