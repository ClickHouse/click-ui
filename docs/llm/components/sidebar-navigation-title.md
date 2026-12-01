# SidebarNavigationTitle

> A sidebar section heading that is a button.

- Import: `import { SidebarNavigationTitle } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/SidebarNavigationTitle`
- Family: Sidebar (Storybook `Sidebar/NavigationTitle`)
- Source: `src/components/SidebarNavigationTitle/SidebarNavigationTitle.tsx`

## Usage

```tsx
import { SidebarNavigationTitle } from '@clickhouse/click-ui';

export const Example = () => (
  <SidebarNavigationTitle
    icon="table"
    label="Tables"
    onClick={() => console.log('open tables')}
  />
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `label` | `ReactNode` | yes |  |  |
| `icon` | `IconName` | no |  |  |
| `iconDir` | `'start' \| 'end'` | no |  |  |
| `selected` | `boolean` | no |  |  |
| `type` | `'main' \| 'sqlSidebar'` | no | `'main'` |  |

Also accepts the native attributes of `HTMLButtonElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type HorizontalDirection = 'start' | 'end';
```

## Data attributes

Click UI's own styles select on these attributes (`src/components/SidebarNavigationTitle/SidebarNavigationTitle.module.css`), so they are present on the rendered elements:

- `data-selected` (`true`)
- `data-state` (`open`)

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLButtonElement`).
