# SidebarCollapsibleItem

> A sidebar row that expands to show nested navigation items.

- Import: `import { SidebarCollapsibleItem } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/SidebarCollapsibleItem`
- Family: Sidebar (Storybook `Sidebar/CollapsibleItem`)
- Source: `src/components/SidebarCollapsibleItem/SidebarCollapsibleItem.tsx`

## Usage

```tsx
import { SidebarCollapsibleItem, SidebarNavigationItem } from '@clickhouse/click-ui';

export const Example = () => (
  <SidebarCollapsibleItem
    label="Tables"
    icon="table"
  >
    <SidebarNavigationItem
      level={1}
      label={<a href="/tables/events">events</a>}
    />
  </SidebarCollapsibleItem>
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | yes |  |  |
| `label` | `ReactNode` | yes |  |  |
| `icon` | `ImageName` | no |  |  |
| `iconDir` | `'start' \| 'end'` | no | `'start'` |  |
| `indicatorDir` | `'start' \| 'end'` | no | `'start'` |  |
| `level` | `number` | no | `0` |  |
| `onOpenChange` | `(value: boolean) => void` | no |  |  |
| `open` | `boolean` | no |  |  |
| `selected` | `boolean` | no |  |  |
| `type` | `'main' \| 'sqlSidebar'` | no | `'main'` |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

## Types

Types the props above refer to, as declared in the source:

```ts
type HorizontalDirection = 'start' | 'end';

type ImageName = /* 302 string literals, such as 'activity', 'airbyte', 'alarm' */;

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type LogoName = /* 79 string literals, such as 'airbyte', 'alloydb', 'apache-iceberg' */;

type FlagName = /* 41 string literals, such as 'australia', 'austria', 'bahrain' */;

type PaymentName = 'amex' | 'mastercard' | 'paypal' | 'visa';
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLDivElement`).
