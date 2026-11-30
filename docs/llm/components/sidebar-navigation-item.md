# SidebarNavigationItem

> One row in a sidebar navigation list.

- Import: `import { SidebarNavigationItem } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/SidebarNavigationItem`
- Family: Sidebar (Storybook `Sidebar/NavigationItem`)
- Source: `src/components/SidebarNavigationItem/SidebarNavigationItem.tsx`

## Usage

```tsx
import { SidebarNavigationItem } from '@clickhouse/click-ui';

export const Example = () => (
  <SidebarNavigationItem
    icon="code-in-square"
    label={<a href="/queries/untitled">Untitled query</a>}
    selected
  />
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `label` | `ReactNode` | yes |  |  |
| `disabled` | `boolean` | no |  |  |
| `icon` | `ImageName` | no |  |  |
| `iconDir` | `'start' \| 'end'` | no |  |  |
| `level` | `number` | no | `0` |  |
| `selected` | `boolean` | no |  |  |
| `type` | `'main' \| 'sqlSidebar'` | no | `'main'` |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

## Types

Types the props above refer to, as declared in the source:

```ts
type ImageName = /* 302 string literals, such as 'activity', 'airbyte', 'alarm' */;

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type LogoName = /* 79 string literals, such as 'airbyte', 'alloydb', 'apache-iceberg' */;

type FlagName = /* 41 string literals, such as 'australia', 'austria', 'bahrain' */;

type PaymentName = 'amex' | 'mastercard' | 'paypal' | 'visa';

type HorizontalDirection = 'start' | 'end';
```

## Data attributes

Click UI's own styles select on these attributes (`src/components/SidebarNavigationItem/SidebarNavigationItem.module.css`), so they are present on the rendered elements:

- `data-selected` (`true`)

## Keyboard and accessibility

- The row itself is a `div`. Put the link or button in `label` so the item is reachable with the keyboard.
