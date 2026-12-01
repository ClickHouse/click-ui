# InputWrapper

> The label, border and error frame the text fields use; for building a custom field.

- Import: `import { InputWrapper } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/InputWrapper`
- Family: Forms
- Source: `src/components/InputWrapper/InputWrapper.tsx`
- Renders these Click UI components: [Label](./label.md)

## Usage

```tsx
import { InputWrapper } from '@clickhouse/click-ui';

export const Example = () => (
  <InputWrapper
    id="api-key"
    label="API key"
  >
    <input id="api-key" />
  </InputWrapper>
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | yes |  |  |
| `id` | `string` | yes |  |  |
| `className` | `string` | no |  |  |
| `dir` | `'start' \| 'end'` | no |  |  |
| `disabled` | `boolean` | no |  |  |
| `error` | `ReactNode` | no |  |  |
| `label` | `ReactNode` | no | `''` |  |
| `labelColor` | `string` | no |  |  |
| `orientation` | `'vertical' \| 'horizontal'` | no |  |  |
| `resize` | `'none' \| 'vertical' \| 'horizontal' \| 'both'` | no | `'none'` |  |

## Data attributes

Click UI's own styles select on these attributes (`src/components/InputWrapper/InputWrapper.module.css`), so they are present on the rendered elements:

- `data-state` (`open`)

## Keyboard and accessibility

No UI SDK behaviour underneath and no keyboard behaviour of its own.

## Common mistakes

- `error` takes the message to show (`error="Name is required"`). There is no separate `errorMessage` or `helperText` prop, and `error={true}` marks the field invalid without showing any text.
- Prefer `TextField`, `NumberField`, `PasswordField`, `SearchField` or `TextAreaField`; use this only when none of them fits.
- `id` must match the `id` of the control inside, because the label points at it.
