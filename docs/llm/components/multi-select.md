# MultiSelect

> A select for choosing several options, shown as removable badges.

- Import: `import { MultiSelect } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/MultiSelect`
- Family: Forms (Storybook `Forms/MultiSelect`)
- Source: `src/components/MultiSelect/MultiSelect.tsx`

## Usage

```tsx
import { MultiSelect } from '@clickhouse/click-ui';
import { useState } from 'react';

const options = [
  { value: 'aws', label: 'AWS' },
  { value: 'gcp', label: 'Google Cloud' },
  { value: 'azure', label: 'Azure' },
];

export const Example = () => {
  const [providers, setProviders] = useState<string[]>([]);
  return (
    <MultiSelect
      label="Cloud providers"
      options={options}
      value={providers}
      onSelect={setProviders}
    />
  );
};
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `allowCreateOption` | `boolean` | no |  |  |
| `checkbox` | `boolean` | no |  |  |
| `children` | `ReactNode` | no |  |  |
| `container` | `HTMLElement` | no |  |  |
| `customText` | `string` | no |  |  |
| `defaultOpen` | `boolean` | no |  |  |
| `defaultValue` | `readonly string[]` | no |  |  |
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
| `onSelect` | `( value: string[], type?: SelectionType, evt?: KeyboardEvent<HTMLElement> \| MouseEvent<HTMLElement> ) => void` | no |  |  |
| `options` | `readonly SelectOptionListItem[]` | no |  |  |
| `orientation` | `'horizontal' \| 'vertical'` | no |  |  |
| `placeholder` | `string` | no |  |  |
| `selectLabel` | `string` | no |  |  |
| `showSearch` | `boolean` | no |  |  |
| `sortable` | `boolean` | no |  |  |
| `triggerProps` | `HTMLAttributes<HTMLButtonElement>` | no |  |  |
| `useFullWidthItems` | `boolean` | no |  |  |
| `value` | `readonly string[]` | no |  |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Parts

Render the parts inside `<MultiSelect>`.

### MultiSelect.Group

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `heading` | `ReactNode` | yes |  |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

### MultiSelect.Item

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

### MultiSelect.ItemDescription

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

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLDivElement`).

## Common mistakes

- `error` takes the message to show (`error="Name is required"`). There is no separate `errorMessage` or `helperText` prop, and `error={true}` marks the field invalid without showing any text.
- The parts (`MultiSelect.Group`, `MultiSelect.Item`, `MultiSelect.ItemDescription`) are properties of `MultiSelect`, not separate exports, and only work inside `<MultiSelect>`.
- The change callback is `onSelect`, not `onChange`.
- Pass the options either as the `options` prop or as `Item` children, never both.
- Every option needs a unique `value`; the visible text is the `label` (in `options`) or the children (of an `Item`).
- `value` and the argument of `onSelect` are string arrays.
