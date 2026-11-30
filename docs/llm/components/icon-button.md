# IconButton

> A button that shows only an icon.

- Import: `import { IconButton } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/IconButton`
- Family: Buttons (Storybook `Buttons/IconButton`)
- Source: `src/components/IconButton/IconButton.tsx`

## Usage

```tsx
import { IconButton } from '@clickhouse/click-ui';

export const Example = () => (
  <IconButton
    icon="trash"
    type="ghost"
    aria-label="Delete row"
    onClick={() => console.log('delete')}
  />
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `icon` | `ImageName` | yes |  |  |
| `disabled` | `boolean` | no |  |  |
| `htmlType` | `'button' \| 'reset' \| 'submit'` | no | `'button'` | Used for native button type attribute. |
| `size` | `'default' \| 'sm' \| 'xs'` | no |  |  |
| `type` | `'primary' \| 'secondary' \| 'ghost' \| 'danger' \| 'info'` | no | `'primary'` | The visual style variant of the button. |

Also accepts the native attributes of `HTMLButtonElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLButtonElement`.

## Types

Types the props above refer to, as declared in the source:

```ts
type ImageName = /* 302 string literals, such as 'activity', 'airbyte', 'alarm' */;

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type LogoName = /* 79 string literals, such as 'airbyte', 'alloydb', 'apache-iceberg' */;

type FlagName = /* 41 string literals, such as 'australia', 'austria', 'bahrain' */;

type PaymentName = 'amex' | 'mastercard' | 'paypal' | 'visa';
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

- Always pass `aria-label`. Without it the accessible name falls back to the icon name, which is rarely a useful label.

## Common mistakes

- `type` is the visual variant (`primary`, `secondary`, `ghost`, `danger`, `info`); the native button type is `htmlType` (default `button`).
- The icon goes in `icon` (a name), not in children.
