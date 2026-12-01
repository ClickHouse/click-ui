# Select

> A dropdown for choosing one option, with optional search and option groups.

- Import: `import { Select } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Select`
- Family: Forms (Storybook `Forms/Select`)
- Source: `src/components/Select/Select.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/popover`
- Renders these Click UI components: [Badge](./badge.md), [Checkbox](./checkbox.md), [Container](./container.md), [IconButton](./icon-button.md), [Label](./label.md), [Separator](./separator.md), [Text](./text.md)

## Usage

```tsx
import { Select } from '@clickhouse/click-ui';
import { useState } from 'react';

const options = [
  { value: 'aws', label: 'AWS' },
  { value: 'gcp', label: 'Google Cloud' },
  { value: 'azure', label: 'Azure', disabled: true },
];

export const Example = () => {
  const [provider, setProvider] = useState('aws');
  return (
    <Select
      label="Cloud provider"
      options={options}
      value={provider}
      onSelect={setProvider}
    />
  );
};
```

Options can also be children: `<Select.Item value="aws">AWS</Select.Item>`, grouped with `<Select.Group heading="Cloud">`. A group in `options` is `{ heading, options: [...] }`.

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `allowCreateOption` | `boolean` | no |  |  |
| `checkbox` | `boolean` | no |  |  |
| `children` | `ReactNode` | no |  |  |
| `container` | `HTMLElement` | no |  |  |
| `customText` | `string` | no |  |  |
| `defaultOpen` | `boolean` | no |  |  |
| `defaultValue` | `string` | no |  |  |
| `dir` | `'start' \| 'end'` | no |  |  |
| `disabled` | `boolean` | no |  |  |
| `error` | `ReactNode` | no |  |  |
| `form` | `string` | no |  |  |
| `itemCharacterLimit` | `string` | no |  |  |
| `label` | `ReactNode` | no |  |  |
| `maxHeight` | `string` | no |  |  |
| `modal` | `boolean` | no |  |  |
| `multiple` | `boolean` | no |  |  |
| `name` | `string` | no |  |  |
| `noAvailableOptions` | `boolean \| ((props: NoAvailableOptionsFactoryProps) => ReactNode)` | no |  | Controls rendering when no options are available. - false: renders nothing - true: renders default message 'No Options found' with search term if present - ({ search: string, onClose: () => void }) => ReactNode: renders the returned node allowing dynamic content based on current search string. |
| `onOpenChange` | `(open: boolean) => void` | no |  |  |
| `onSelect` | `( value: string, type?: SelectionType, evt?: KeyboardEvent<HTMLElement> \| MouseEvent<HTMLElement> ) => void` | no |  |  |
| `options` | `readonly SelectOptionListItem[]` | no |  |  |
| `orientation` | `'horizontal' \| 'vertical'` | no |  |  |
| `placeholder` | `string` | no |  |  |
| `selectLabel` | `string` | no |  |  |
| `showSearch` | `boolean` | no |  |  |
| `triggerProps` | `HTMLAttributes<HTMLButtonElement>` | no |  |  |
| `useFullWidthItems` | `boolean` | no |  |  |
| `value` | `string` | no |  |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Parts

Render the parts inside `<Select>`.

### Select.Group

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `heading` | `ReactNode` | yes |  |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

### Select.Item

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `value` | `string` | yes | `''` |  |
| `children` | `ReactNode` | no |  |  |
| `description` | `ReactNode` | no |  |  |
| `disabled` | `boolean` | no | `false` |  |
| `icon` | `ImageName` | no |  |  |
| `iconDir` | `'start' \| 'end'` | no |  |  |
| `label` | `ReactNode` | no |  |  |
| `onSelect` | `( value: string, type?: SelectionType, evt?: KeyboardEvent<HTMLElement> \| MouseEvent<HTMLElement> ) => void` | no |  |  |
| `separator` | `boolean` | no |  |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

### Select.ItemDescription

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | yes |  | The text content to display. |
| `align` | `'left' \| 'center' \| 'right'` | no |  | The text alignment. |
| `className` | `string` | no |  | Additional CSS class name. |
| `color` | `'default' \| 'muted' \| 'danger' \| 'disabled' \| 'warning'` | no |  | The text color variant. |
| `component` | `'p'` | no |  | Custom component to render as. |
| `fillWidth` | `boolean` | no |  | Whether the text should fill the full width of its container. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | no |  | The font size of the text. |
| `weight` | `'normal' \| 'medium' \| 'semibold' \| 'bold' \| 'mono'` | no |  | The font weight of the text. |
| `wrap` | `'wrap' \| 'nowrap' \| 'break-word' \| 'break-all'` | no |  | Text wrapping, unset by default - inherits from parent. |

`ref` points at `HTMLDivElement`.

## Types

Types the props above refer to, as declared in the source:

```ts
type SelectionType = 'custom' | 'default';

type SelectOptionListItem = SelectGroupOptionItem | SelectOptionItem;

interface SelectGroupOptionItem extends Omit<
  SelectGroupProps,
  'children' | 'label' | 'description'
> {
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

interface SelectOptionItem extends Omit<
  SelectItemProps,
  'children' | 'label' | 'description'
> {
  heading?: never;
  label: ReactNode;
  description?: ReactNode;
  [key: `data-${string}`]: string;
}

interface NoAvailableOptionsFactoryProps {
  search: string;
  close: () => void;
}

type ImageName = /* 302 string literals, such as 'activity', 'airbyte', 'alarm' */;

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type LogoName = /* 79 string literals, such as 'airbyte', 'alloydb', 'apache-iceberg' */;

type FlagName = /* 41 string literals, such as 'australia', 'austria', 'bahrain' */;

type PaymentName = 'amex' | 'mastercard' | 'paypal' | 'visa';

type HorizontalDirection = 'start' | 'end';

type TextAlignment = 'left' | 'center' | 'right';

type TextColor = 'default' | 'muted' | 'danger' | 'disabled' | 'warning';

type TextSize = 'xs' | 'sm' | 'md' | 'lg';

type TextWeight = 'normal' | 'medium' | 'semibold' | 'bold' | 'mono';

type TextWrap = 'wrap' | 'nowrap' | 'break-word' | 'break-all';
```

## Data attributes

Click UI's own styles select on these attributes (`src/components/Select/MultiSelectValue.module.css`, `src/components/Select/SingleSelectValue.module.css`, `src/components/Select/common/SelectComponents.module.css`), so they are present on the rendered elements:

- `data-disabled`
- `data-hide-in-trigger`
- `data-open`

Set by the UI SDK parts this component renders (the slot selector is the `data-slot` UI SDK gives the part):

| UI SDK part | Slot selector | State attributes |
| --- | --- | --- |
| `PopoverTrigger` | `[data-slot="popover-trigger"]` | `data-closed`, `data-disabled`, `data-open` |
| `PopoverContent` | `[data-slot="popover-content"]` | `data-closed`, `data-presentation` (`popover`, `sheet`), `data-open`, `data-starting-style`, `data-ending-style`, `data-side` (`top`, `right`, `bottom`, `left`), `data-align` (`start`, `center`, `end`) |

`data-testid` values set by the component: `multi-select-checkbox`, `select-search-close`, `select-search-input`, `select-trigger`.

## Keyboard and accessibility

Full accessibility notes and the tested behaviour list: `node_modules/@ui-sdk/react/docs/components/popover.md`.

## Common mistakes

- `error` takes the message to show (`error="Name is required"`). There is no separate `errorMessage` or `helperText` prop, and `error={true}` marks the field invalid without showing any text.
- The parts (`Select.Group`, `Select.Item`, `Select.ItemDescription`) are properties of `Select`, not separate exports, and only work inside `<Select>`.
- The change callback is `onSelect`, not `onChange`.
- Pass the options either as the `options` prop or as `Item` children, never both.
- Every option needs a unique `value`; the visible text is the `label` (in `options`) or the children (of an `Item`).
- For several values use `MultiSelect` or `CheckboxMultiSelect`.
- It is not a native `<select>`: there is no `event.target.value`, and tests must open it and press an option.
