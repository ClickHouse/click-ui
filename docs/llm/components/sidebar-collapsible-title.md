# SidebarCollapsibleTitle

> A sidebar section heading that expands to show the items below it.

- Import: `import { SidebarCollapsibleTitle } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/SidebarCollapsibleTitle`
- Family: Sidebar (Storybook `Sidebar/CollapsibleTitle`)
- Source: `src/components/SidebarCollapsibleTitle/SidebarCollapsibleTitle.tsx`

## Usage

```tsx
import { SidebarCollapsibleTitle, SidebarNavigationItem } from '@clickhouse/click-ui';

export const Example = () => (
  <SidebarCollapsibleTitle
    label="Queries"
    icon="code"
  >
    <SidebarNavigationItem label={<a href="/queries/1">Daily report</a>} />
  </SidebarCollapsibleTitle>
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `React.ReactNode` | yes |  |  |
| `label` | `ReactNode` | yes |  |  |
| `icon` | `IconName` | no |  |  |
| `iconDir` | `'start' \| 'end'` | no | `'start'` |  |
| `onOpenChange` | `(value: boolean) => void` | no |  |  |
| `open` | `boolean` | no |  |  |
| `selected` | `boolean` | no |  |  |
| `type` | `'main' \| 'sqlSidebar'` | no | `'main'` |  |

Also accepts the native attributes of `HTMLButtonElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type HorizontalDirection = 'start' | 'end';

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLButtonElement`).
