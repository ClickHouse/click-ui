# Checkbox

> A checkbox with a label; supports an indeterminate state.

- Import: `import { Checkbox } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Checkbox`
- Family: Forms (Storybook `Forms/Checkbox`)
- Source: `src/components/Checkbox/Checkbox.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/checkbox`
- Renders these Click UI components: [GenericLabel](./generic-label.md)

## Usage

```tsx
import { Checkbox } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [accepted, setAccepted] = useState(false);
  return (
    <Checkbox
      label="I accept the terms"
      checked={accepted}
      onCheckedChange={checked => setAccepted(checked === true)}
    />
  );
};
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `className` | `string` | no |  |  |
| `dir` | `'start' \| 'end'` | no | `'end'` |  |
| `label` | `ReactNode` | no |  |  |
| `onCheckedChange` | `((checked: CheckedState, details: ChangeDetails<CheckboxCheckedChangeReason>) => void)` | no |  |  |
| `orientation` | `'vertical' \| 'horizontal'` | no | `'horizontal'` |  |
| `variant` | `'default' \| 'var1' \| 'var2' \| 'var3' \| 'var4' \| 'var5' \| 'var6' \| 'var7'` | no | `'default'` |  |
| `checked` | `'indeterminate' \| boolean` | no |  | Whether it's checked. Pass it to control the checkbox. Inherited from the UI SDK part. |
| `defaultChecked` | `'indeterminate' \| boolean` | no |  | Whether it's checked at first, when uncontrolled. A form reset returns to it. Inherited from the UI SDK part. |
| `disabled` | `boolean` | no |  | Disables it like a native control: it can't be focused or changed, and isn't submitted. Inherited from the UI SDK part. |
| `name` | `string` | no |  | The name it submits under. Without one, it submits nothing. Inherited from the UI SDK part. |
| `readOnly` | `boolean` | no |  | Keeps it focusable and submitted, but stops changes. Inherited from the UI SDK part. |
| `required` | `boolean` | no |  | Blocks form submission until it's checked, with the browser's own message. Inherited from the UI SDK part. |
| `value` | `string` | no |  | What it submits while checked. Inherited from the UI SDK part. |

Also accepts the native attributes of `HTMLButtonElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLButtonElement`.

## Types

Types the props above refer to, as declared in the source:

```ts
type CheckboxVariants =
  'default' | 'var1' | 'var2' | 'var3' | 'var4' | 'var5' | 'var6' | 'var7';
```

## Data attributes

Click UI's own styles select on these attributes (`src/components/Checkbox/Checkbox.module.css`), so they are present on the rendered elements:

- `data-checked`
- `data-disabled`
- `data-indeterminate`

Set by the UI SDK parts this component renders (the slot selector is the `data-slot` UI SDK gives the part):

| UI SDK part | Slot selector | State attributes |
| --- | --- | --- |
| `Checkbox` | `[data-slot="checkbox"]` | `data-checked`, `data-disabled`, `data-readonly`, `data-required`, `data-unchecked`, `data-indeterminate` |
| `CheckboxIndicator` | `[data-slot="checkbox-indicator"]` | `data-checked`, `data-disabled`, `data-readonly`, `data-required`, `data-unchecked`, `data-indeterminate`, `data-starting-style`, `data-ending-style` |

`data-testid` values set by the component: `checkbox`.

## Keyboard and accessibility

Keyboard, from the UI SDK `checkbox` behaviour:

| Key | Does |
| --- | --- |
| Tab | Moves to the next checkbox |
| Space | Checks or unchecks it, or checks a mixed one |
| Enter | Submits its form |

Full accessibility notes and the tested behaviour list: `node_modules/@ui-sdk/react/docs/components/checkbox.md`.

- The control is a `button` with `role="checkbox"`, not an `<input type="checkbox">`. In tests query it with `getByRole('checkbox')`.
- Name the control with `label`, or with `aria-label` when there is no visible label.

## Common mistakes

- The change callback is `onCheckedChange(checked)`, not `onChange(event)`.
- `checked` can be `'indeterminate'`, so compare with `=== true` before storing it as a boolean.
