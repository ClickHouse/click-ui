# AutoComplete

> A text input that filters a list of options as the user types and selects one.

- Import: `import { AutoComplete } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/AutoComplete`
- Family: Display (Storybook `Display/AutoComplete`)
- Source: `src/components/AutoComplete/AutoComplete.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/popover`
- Renders these Click UI components: [SearchField](./search-field.md), [Separator](./separator.md)

## Usage

```tsx
import { AutoComplete } from '@clickhouse/click-ui';
import { useState } from 'react';

const options = [
  { value: 'eu-west-1', label: 'Europe (Ireland)' },
  { value: 'us-east-1', label: 'US East (N. Virginia)' },
];

export const Example = () => {
  const [region, setRegion] = useState('');
  return (
    <AutoComplete
      label="Region"
      options={options}
      value={region}
      onSelect={setRegion}
    />
  );
};
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `allowCreateOption` | `boolean` | no |  | **Deprecated.** Has no effect: AutoComplete never implemented option creation. |
| `children` | `ReactNode` | no |  |  |
| `container` | `HTMLElement \| null` | no |  |  |
| `defaultOpen` | `boolean` | no |  |  |
| `dir` | `'start' \| 'end'` | no |  |  |
| `disabled` | `boolean` | no |  |  |
| `error` | `ReactNode` | no |  |  |
| `label` | `ReactNode` | no |  |  |
| `modal` | `boolean` | no |  |  |
| `onOpenChange` | `(open: boolean) => void` | no |  |  |
| `onSelect` | `(value: string) => void` | no |  |  |
| `open` | `boolean` | no |  |  |
| `options` | `readonly AutoCompleteOptionListItem[]` | no |  |  |
| `orientation` | `'horizontal' \| 'vertical'` | no |  |  |
| `placeholder` | `string` | no | `'Search'` |  |
| `value` | `string` | no | `''` |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Parts

Render the parts inside `<AutoComplete>`.

### AutoComplete.Group

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `heading` | `ReactNode` | yes |  |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

### AutoComplete.Item

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `value` | `string` | yes | `''` |  |
| `children` | `ReactNode` | no |  |  |
| `disabled` | `boolean` | no | `false` |  |
| `icon` | `ImageName` | no |  |  |
| `iconDir` | `'start' \| 'end'` | no |  |  |
| `label` | `ReactNode` | no |  |  |
| `onSelect` | `(value: string) => void` | no |  |  |
| `separator` | `boolean` | no |  |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

## Types

Types the props above refer to, as declared in the source:

```ts
type AutoCompleteOptionListItem = SelectGroupOptionItem | SelectOptionItem;

interface SelectGroupOptionItem extends Omit<SelectGroupProps, 'children' | 'label'> {
  options: readonly SelectOptionItem[];
  label?: never;
  [key: `data-${string}`]: string;
}

interface SelectGroupProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'heading'
> {
  heading: ReactNode;
  value?: never;
  onSelect?: never;
}

interface SelectOptionItem extends Omit<SelectItemProps, 'children' | 'label'> {
  heading?: never;
  label: ReactNode;
  [key: `data-${string}`]: string;
}

type ImageName = /* 302 string literals, such as 'activity', 'airbyte', 'alarm' */;

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type LogoName = /* 79 string literals, such as 'airbyte', 'alloydb', 'apache-iceberg' */;

type FlagName = /* 41 string literals, such as 'australia', 'austria', 'bahrain' */;

type PaymentName = 'amex' | 'mastercard' | 'paypal' | 'visa';

type HorizontalDirection = 'start' | 'end';
```

## Data attributes

Set by the UI SDK parts this component renders (the slot selector is the `data-slot` UI SDK gives the part):

| UI SDK part | Slot selector | State attributes |
| --- | --- | --- |
| `PopoverTrigger` | `[data-slot="popover-trigger"]` | `data-closed`, `data-disabled`, `data-open` |
| `PopoverContent` | `[data-slot="popover-content"]` | `data-closed`, `data-presentation` (`popover`, `sheet`), `data-open`, `data-starting-style`, `data-ending-style`, `data-side` (`top`, `right`, `bottom`, `left`), `data-align` (`start`, `center`, `end`) |

`data-testid` values set by the component: `autocomplete-trigger`.

## Keyboard and accessibility

Full accessibility notes and the tested behaviour list: `node_modules/@ui-sdk/react/docs/components/popover.md`.

## Common mistakes

- `error` takes the message to show (`error="Name is required"`). There is no separate `errorMessage` or `helperText` prop, and `error={true}` marks the field invalid without showing any text.
- `allowCreateOption` is still accepted but has no effect; the prop table says why. Do not pass it in new code.
- The parts (`AutoComplete.Group`, `AutoComplete.Item`) are properties of `AutoComplete`, not separate exports, and only work inside `<AutoComplete>`.
- The change callback is `onSelect(value)`, not `onChange`.
