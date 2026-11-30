# Switch

> An on/off toggle with a label.

- Import: `import { Switch } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Switch`
- Family: Forms (Storybook `Forms/Switch`)
- Source: `src/components/Switch/Switch.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/switch`
- Renders these Click UI components: [GenericLabel](./generic-label.md)

## Usage

```tsx
import { Switch } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [enabled, setEnabled] = useState(false);
  return (
    <Switch
      label="Email notifications"
      checked={enabled}
      onCheckedChange={setEnabled}
    />
  );
};
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `checked` | `boolean` | yes |  | Whether it's checked. Pass it to control the checkbox. |
| `dir` | `'start' \| 'end'` | no |  |  |
| `disabled` | `boolean` | no |  | Disables it like a native control: it can't be focused or changed, and isn't submitted. |
| `label` | `ReactNode` | no |  |  |
| `orientation` | `'vertical' \| 'horizontal'` | no |  |  |
| `defaultChecked` | `boolean` | no |  | Whether it's checked at first, when uncontrolled. A form reset returns to it. Inherited from the UI SDK part. |
| `name` | `string` | no |  | The name it submits under. Without one, it submits nothing. Inherited from the UI SDK part. |
| `onCheckedChange` | `((checked: boolean, details: ChangeDetails<CheckboxCheckedChangeReason>) => void)` | no |  | Runs when a user or a form reset wants to change it. `details.reason` says why, and `details.cancel()` stops it. Inherited from the UI SDK part. |
| `readOnly` | `boolean` | no |  | Keeps it focusable and submitted, but stops changes. Inherited from the UI SDK part. |
| `required` | `boolean` | no |  | Blocks form submission until it's checked, with the browser's own message. Inherited from the UI SDK part. |
| `value` | `string` | no |  | What it submits while checked. Inherited from the UI SDK part. |

Also accepts the native attributes of `HTMLButtonElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLButtonElement`.

## Data attributes

Click UI's own styles select on these attributes (`src/components/Switch/Switch.module.css`), so they are present on the rendered elements:

- `data-checked`
- `data-disabled`

Set by the UI SDK parts this component renders (the slot selector is the `data-slot` UI SDK gives the part):

| UI SDK part | Slot selector | State attributes |
| --- | --- | --- |
| `Switch` | `[data-slot="switch"]` | `data-checked`, `data-disabled`, `data-readonly`, `data-required`, `data-unchecked`, `data-invalid` |
| `SwitchThumb` | `[data-slot="switch-thumb"]` | `data-checked`, `data-disabled`, `data-readonly`, `data-required`, `data-unchecked` |

## Keyboard and accessibility

Keyboard, from the UI SDK `switch` behaviour:

| Key | Does |
| --- | --- |
| Tab | Moves to the next switch |
| Space | Turns it on or off |
| Enter | Submits its form, and never toggles it |

Full accessibility notes and the tested behaviour list: `node_modules/@ui-sdk/react/docs/components/switch.md`.

- The control is a `button` with `role="switch"`. In tests query it with `getByRole('switch')`.
- Name the control with `label`, or with `aria-label` when there is no visible label.

## Common mistakes

- `checked` is required: the switch is always controlled.
- The change callback is `onCheckedChange(checked)`, not `onChange(event)`.
