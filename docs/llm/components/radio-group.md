# RadioGroup

> A group of radio buttons for choosing one option.

- Import: `import { RadioGroup } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/RadioGroup`
- Family: Forms (Storybook `Forms/RadioGroup`)
- Source: `src/components/RadioGroup/RadioGroup.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/radio`
- Renders these Click UI components: [GenericLabel](./generic-label.md), [Label](./label.md)

## Usage

```tsx
import { RadioGroup } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [plan, setPlan] = useState('basic');
  return (
    <RadioGroup
      label="Plan"
      value={plan}
      onValueChange={setPlan}
    >
      <RadioGroup.Item
        value="basic"
        label="Basic"
      />
      <RadioGroup.Item
        value="scale"
        label="Scale"
      />
    </RadioGroup>
  );
};
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | no |  |  |
| `className` | `string` | no |  |  |
| `defaultValue` | `string` | no |  |  |
| `dir` | `'start' \| 'end'` | no |  | Puts the label before (`start`) or after (`end`) the group. |
| `error` | `ReactNode` | no |  | Error message shown below the group. |
| `inline` | `boolean` | no |  | Lays the items out in a row instead of a column. |
| `itemDir` | `'rtl' \| 'ltr'` | no |  | Text direction of the items. |
| `label` | `ReactNode` | no |  |  |
| `onValueChange` | `(value: string, details: RadioGroupChangeDetails) => void` | no |  |  |
| `orientation` | `'vertical' \| 'horizontal'` | no |  | Puts the label beside (`horizontal`) or above or below (`vertical`) the group. |
| `value` | `string` | no |  |  |
| `disabled` | `boolean` | no |  | Disables every radio like native ones: they can't be focused or changed, and the value isn't submitted. Inherited from the UI SDK part. |
| `name` | `string` | no |  | The name the value submits under. Without one, the group submits nothing. Inherited from the UI SDK part. |
| `readOnly` | `boolean` | no |  | Keeps the items focusable and the value submitted, but stops changes. Inherited from the UI SDK part. |
| `required` | `boolean` | no |  | Blocks form submission until an item is checked, with the browser's own message. Inherited from the UI SDK part. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

## Parts

Render the parts inside `<RadioGroup>`.

### RadioGroup.Item

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `value` | `string` | yes |  | What the group's value becomes when this item is checked. |
| `disabled` | `boolean` | no |  |  |
| `label` | `ReactNode` | no |  |  |
| `required` | `boolean` | no |  | **Deprecated.** Has no effect. Set `required` on `RadioGroup` instead. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type RadioGroupChangeDetails = Parameters<
  NonNullable<SdkRadioGroupProps['onValueChange']>
>[1];

type SdkRadioGroupProps = ComponentProps<typeof SdkRadioGroup<string>>;
```

## Data attributes

Click UI's own styles select on these attributes (`src/components/RadioGroup/RadioGroup.module.css`), so they are present on the rendered elements:

- `data-checked`
- `data-disabled`

Set by the UI SDK parts this component renders (the slot selector is the `data-slot` UI SDK gives the part):

| UI SDK part | Slot selector | State attributes |
| --- | --- | --- |
| `RadioGroup` | `[data-slot="radio-group"]` | `data-readonly`, `data-required`, `data-disabled` |
| `Radio` | `[data-slot="radio"]` | `data-checked`, `data-readonly`, `data-required`, `data-unchecked`, `data-disabled` |
| `RadioIndicator` | `[data-slot="radio-indicator"]` | `data-checked`, `data-readonly`, `data-required`, `data-unchecked`, `data-disabled`, `data-starting-style`, `data-ending-style` |

## Keyboard and accessibility

Keyboard, from the UI SDK `radio` behaviour:

| Key | Does |
| --- | --- |
| Tab | Moves into the group, onto the checked radio or the first enabled one |
| Arrow keys | Move to the next or previous radio and check it, skipping disabled ones |
| Space | Checks the focused radio |
| Enter | Submits its form |

Full accessibility notes and the tested behaviour list: `node_modules/@ui-sdk/react/docs/components/radio.md`.

## Common mistakes

- `error` takes the message to show (`error="Name is required"`). There is no separate `errorMessage` or `helperText` prop, and `error={true}` marks the field invalid without showing any text.
- `required` of `RadioGroup.Item` is still accepted but has no effect; the prop table says why. Do not pass it in new code.
- The parts (`RadioGroup.Item`) are properties of `RadioGroup`, not separate exports, and only work inside `<RadioGroup>`.
- The change callback is `onValueChange(value)`, not `onChange(event)`.
- The option text is the `label` prop of `RadioGroup.Item`, not its children.
- The options are laid out in a row by default; pass `inline={false}` to stack them.
