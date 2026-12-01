# FileTabElement

> A single fixed tab-shaped button for the start or end of a `FileTabs` bar.

- Import: `import { FileTabElement } from '@clickhouse/click-ui';`
- Family: Display
- Source: `src/components/FileTabs/FileTabs.tsx`
- Renders these Click UI components: [IconButton](./icon-button.md)

## Usage

```tsx
import { FileTabElement } from '@clickhouse/click-ui';

export const Example = () => (
  <FileTabElement
    icon="home"
    aria-label="Home"
  />
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `active` | `boolean` | no | `false` |  |
| `icon` | `IconName \| ReactNode` | no |  |  |
| `preview` | `boolean` | no |  |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;
```

## Data attributes

Click UI's own styles select on these attributes (`src/components/FileTabs/FileTabs.module.css`), so they are present on the rendered elements:

- `data-indicator` (`danger`, `info`, `neutral`, `success`, `warning`)
- `data-type` (`close`)

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLDivElement`).
