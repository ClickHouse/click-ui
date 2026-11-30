# CardPromotion

> A one-line promotional banner with an icon and a label.

- Import: `import { CardPromotion } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/CardPromotion`
- Family: Cards (Storybook `Cards/Promotion Card`)
- Source: `src/components/CardPromotion/CardPromotion.tsx`
- Renders these Click UI components: [Text](./text.md)

## Usage

```tsx
import { CardPromotion } from '@clickhouse/click-ui';

export const Example = () => (
  <CardPromotion
    icon="star"
    label="Join us at the next ClickHouse meetup"
  />
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `icon` | `IconName` | yes |  |  |
| `label` | `string` | yes |  |  |
| `dismissible` | `boolean` | no | `false` |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;
```

## Data attributes

No state data attributes.

`data-testid` values set by the component: `click-alert-dismiss-button`.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLDivElement`).
