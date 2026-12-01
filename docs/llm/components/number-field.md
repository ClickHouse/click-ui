# NumberField

> A number input with a label, error message and optional stepper controls.

- Import: `import { NumberField } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/NumberField`
- Family: Forms (Storybook `Forms/Input/NumberField`)
- Source: `src/components/NumberField/NumberField.tsx`
- Renders these Click UI components: [InputWrapper](./input-wrapper.md)

## Usage

```tsx
import { NumberField } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [replicas, setReplicas] = useState('3');
  return (
    <NumberField
      label="Replicas"
      value={replicas}
      onChange={setReplicas}
      min={1}
      max={10}
    />
  );
};
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `onChange` | `(inputValue: string, e?: ChangeEvent<HTMLInputElement>) => void` | yes |  | Callback when the input value changes. |
| `className` | `string` | no |  |  |
| `dir` | `'start' \| 'end'` | no |  | The direction/position of the label - start places label before, end places label after. |
| `disabled` | `boolean` | no |  |  |
| `endContent` | `ReactNode` | no |  | Additional content to the right of the control. |
| `error` | `ReactNode` | no |  |  |
| `hideControls` | `boolean` | no |  | Whether to hide the increment/decrement controls. |
| `label` | `ReactNode` | no |  |  |
| `labelColor` | `string` | no |  |  |
| `loading` | `boolean` | no |  | Whether to show a loading spinner. |
| `orientation` | `'vertical' \| 'horizontal'` | no |  | The orientation of the label relative to the input. |
| `resize` | `'none' \| 'vertical' \| 'horizontal' \| 'both'` | no |  |  |
| `startContent` | `ReactNode` | no |  | Additional content to the left of the control. |
| `type` | `'number'` | no |  | The input type - always number for NumberField. |
| `defaultValue` | `string \| number \| readonly string[]` | no |  | Native attribute. |
| `name` | `string` | no |  | Native attribute. |
| `placeholder` | `string` | no |  | Native attribute. |
| `readOnly` | `boolean` | no |  | Native attribute. |
| `required` | `boolean` | no |  | Native attribute. |
| `value` | `string \| number \| readonly string[]` | no |  | Native attribute. |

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
- `onChange` reports a string, also for numbers. Keep the string in state and convert with `Number()` where you use it.
