# CardPrimary

> A card with an icon, title, description and one call-to-action button.

- Import: `import { CardPrimary } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/CardPrimary`
- Family: Cards (Storybook `Cards/Primary Card`)
- Source: `src/components/CardPrimary/CardPrimary.tsx`
- Renders these Click UI components: [Badge](./badge.md), [Button](./button.md), [Container](./container.md), [Spacer](./spacer.md), [Text](./text.md), [Title](./title.md)

## Usage

```tsx
import { CardPrimary } from '@clickhouse/click-ui';

export const Example = () => (
  <CardPrimary
    icon="building"
    title="Create a service"
    description="Start a new ClickHouse service in your organization."
    infoText="Get started"
    infoUrl="https://clickhouse.com"
  />
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `alignContent` | `'start' \| 'center' \| 'end'` | no |  |  |
| `children` | `ReactNode` | no |  |  |
| `description` | `ReactNode` | no |  |  |
| `disabled` | `boolean` | no | `false` |  |
| `hasShadow` | `boolean` | no | `false` |  |
| `icon` | `IconName` | no |  |  |
| `iconUrl` | `string` | no |  |  |
| `infoText` | `string` | no |  |  |
| `infoUrl` | `string` | no |  |  |
| `isSelected` | `boolean` | no |  |  |
| `onButtonClick` | `MouseEventHandler<HTMLElement>` | no |  |  |
| `size` | `'sm' \| 'md'` | no |  |  |
| `title` | `string` | no |  |  |
| `topBadgeText` | `string` | no |  |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type CardPrimarySize = 'sm' | 'md';

type ContentAlignment = 'start' | 'center' | 'end';
```

## Data attributes

No state data attributes.

`data-testid` values set by the component: `card-top-badge`.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLDivElement`).

## Common mistakes

- The button is configured with `infoText` and `infoUrl` or `onButtonClick`; do not add your own button as children.
