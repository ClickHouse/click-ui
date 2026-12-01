# FileTabs

> A bar of closable, reorderable tabs for open files or queries.

- Import: `import { FileTabs } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/FileTabs`
- Family: Display (Storybook `Display/FileTabs`)
- Source: `src/components/FileTabs/FileTabs.tsx`
- Renders these Click UI components: [IconButton](./icon-button.md)

## Usage

```tsx
import { FileTabs } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [tabs, setTabs] = useState(['query-1.sql', 'query-2.sql']);
  const [selected, setSelected] = useState(0);
  return (
    <FileTabs
      selectedIndex={selected}
      onSelect={setSelected}
      onClose={index => setTabs(current => current.filter((_, i) => i !== index))}
      onReorderTab={() => undefined}
    >
      {tabs.map((name, index) => (
        <FileTabs.Tab
          key={name}
          index={index}
          text={name}
          icon="code-in-square"
        />
      ))}
    </FileTabs>
  );
};
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `ReactElement<FileTabProps> \| ReactElement<FileTabProps>[]` | yes |  | `FileTabs.Tab` elements. |
| `onClose` | `(index: number) => void` | yes |  |  |
| `onReorderTab` | `(sourcePosition: number, destinationPosition: number) => void` | yes |  | Called when a tab is dragged to a new position. |
| `onSelect` | `(index: number) => void` | yes |  |  |
| `list` | `ItemInterface[]` | no |  | Sortable items, one per tab. Built from `children` when omitted. |
| `selectedIndex` | `number` | no |  |  |
| `setList` | `(newState: ItemInterface[], sortable: Sortable \| null, store: Store) => void` | no |  | Setter for a controlled `list`. |

## Parts

Render the parts inside `<FileTabs>`.

### FileTabs.Tab

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `index` | `number` | yes |  |  |
| `text` | `string` | yes |  |  |
| `icon` | `IconName \| ReactNode` | no |  |  |
| `onClose` | `() => void` | no |  |  |
| `preview` | `boolean` | no |  | Shows the tab as a preview, in italics. |
| `status` | `'default' \| 'success' \| 'neutral' \| 'danger' \| 'warning' \| 'info'` | no | `'default'` |  |
| `testId` | `string` | no |  | Prefix for `data-testid`: the tab gets `<testId>-<index>`. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
interface FileTabProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  onClose?: () => void;
  index: number;
  status?: FileTabStatusType;
  icon?: IconName | ReactNode;
  text: string;
  /** Prefix for `data-testid`: the tab gets `<testId>-<index>`. */
  testId?: string;
  /** Shows the tab as a preview, in italics. */
  preview?: boolean;
}

type FileTabStatusType =
  'default' | 'success' | 'neutral' | 'danger' | 'warning' | 'info';

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;
```

## Data attributes

Click UI's own styles select on these attributes (`src/components/FileTabs/FileTabs.module.css`), so they are present on the rendered elements:

- `data-indicator` (`danger`, `info`, `neutral`, `success`, `warning`)
- `data-type` (`close`)

## Keyboard and accessibility

No UI SDK behaviour underneath and no keyboard behaviour of its own.

## Common mistakes

- The parts (`FileTabs.Tab`) are properties of `FileTabs`, not separate exports, and only work inside `<FileTabs>`.
- Tabs are addressed by `index`, not by a value: pass `index` to every `FileTabs.Tab` and keep `selectedIndex` in state.
- `onSelect`, `onClose` and `onReorderTab` are all required.
- To switch between views of one page use `Tabs`.
