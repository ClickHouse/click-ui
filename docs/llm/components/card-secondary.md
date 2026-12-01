# CardSecondary

> A card with an icon, title, description, optional badge and a link at the bottom.

- Import: `import { CardSecondary } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/CardSecondary`
- Family: Cards (Storybook `Cards/Secondary Card`)
- Source: `src/components/CardSecondary/CardSecondary.tsx`
- Renders these Click UI components: [Badge](./badge.md), [Text](./text.md), [Title](./title.md)

## Usage

```tsx
import { CardSecondary } from '@clickhouse/click-ui';

export const Example = () => (
  <CardSecondary
    icon="book"
    title="Documentation"
    description="Guides and reference for ClickHouse Cloud."
    infoText="Read the docs"
    infoUrl="https://clickhouse.com/docs"
  />
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `description` | `ReactNode` | yes |  |  |
| `title` | `string` | yes |  |  |
| `badgeState` | `'default' \| 'success' \| 'neutral' \| 'danger' \| 'disabled' \| 'warning' \| 'info'` | no |  |  |
| `badgeText` | `string` | no | `''` |  |
| `disabled` | `boolean` | no | `false` |  |
| `hasShadow` | `boolean` | no | `false` |  |
| `icon` | `ImageName` | no |  |  |
| `iconUrl` | `string` | no |  |  |
| `infoAssetSize` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | no | `'md'` |  |
| `infoIcon` | `IconName` | no | `'chevron-right'` |  |
| `infoText` | `string` | no |  |  |
| `infoUrl` | `string` | no |  |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type ImageName = /* 302 string literals, such as 'activity', 'airbyte', 'alarm' */;

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type LogoName = /* 79 string literals, such as 'airbyte', 'alloydb', 'apache-iceberg' */;

type FlagName = /* 41 string literals, such as 'australia', 'austria', 'bahrain' */;

type PaymentName = 'amex' | 'mastercard' | 'paypal' | 'visa';

type BadgeState =
  'default' | 'success' | 'neutral' | 'danger' | 'disabled' | 'warning' | 'info';

type AssetSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLDivElement`).
