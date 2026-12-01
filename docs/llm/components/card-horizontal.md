# CardHorizontal

> A wide, optionally selectable card with an icon, title, description and badge.

- Import: `import { CardHorizontal } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/CardHorizontal`
- Family: Cards (Storybook `Cards/Horizontal Card`)
- Source: `src/components/CardHorizontal/CardHorizontal.tsx`
- Renders these Click UI components: [Badge](./badge.md), [Button](./button.md), [Container](./container.md)

## Usage

```tsx
import { CardHorizontal } from '@clickhouse/click-ui';

export const Example = () => (
  <CardHorizontal
    icon="database"
    title="Production"
    description="3 replicas, 16 GB each"
    badgeText="Active"
    badgeState="success"
  />
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `alignment` | `'center' \| 'top'` | no | `'center'` |  |
| `badgeIcon` | `IconName` | no |  |  |
| `badgeIconDir` | `'start' \| 'end'` | no |  |  |
| `badgeState` | `'default' \| 'success' \| 'neutral' \| 'danger' \| 'disabled' \| 'warning' \| 'info'` | no |  |  |
| `badgeText` | `string` | no |  |  |
| `children` | `ReactNode` | no |  |  |
| `color` | `'default' \| 'muted'` | no | `'default'` |  |
| `description` | `ReactNode` | no |  |  |
| `disabled` | `boolean` | no | `false` |  |
| `icon` | `ImageName` | no |  |  |
| `infoText` | `string` | no |  |  |
| `infoUrl` | `string` | no |  |  |
| `isSelectable` | `boolean` | no | `infoText ? false : true` |  |
| `isSelected` | `boolean` | no |  |  |
| `onButtonClick` | `MouseEventHandler<HTMLElement>` | no |  |  |
| `onClick` | `MouseEventHandler<HTMLDivElement>` | no |  |  |
| `size` | `'sm' \| 'md'` | no | `'md'` |  |
| `title` | `ReactNode` | no |  |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type ImageName = /* 302 string literals, such as 'activity', 'airbyte', 'alarm' */;

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type LogoName = /* 79 string literals, such as 'airbyte', 'alloydb', 'apache-iceberg' */;

type FlagName = /* 41 string literals, such as 'australia', 'austria', 'bahrain' */;

type PaymentName = 'amex' | 'mastercard' | 'paypal' | 'visa';

type CardColor = 'default' | 'muted';

type CardSize = 'sm' | 'md';

type BadgeState =
  'default' | 'success' | 'neutral' | 'danger' | 'disabled' | 'warning' | 'info';

type CardAlignment = 'center' | 'top';
```

## Data attributes

No state data attributes.

`data-testid` values set by the component: `horizontal-card-badge`, `horizontal-card-button`.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLDivElement`).
