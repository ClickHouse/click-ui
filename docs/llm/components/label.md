# Label

> The label above or beside a form field.

- Import: `import { Label } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Label`
- Family: Forms (Storybook `Forms/Label`)
- Source: `src/components/Label/Label.tsx`

## Usage

```tsx
import { Label } from '@clickhouse/click-ui';

export const Example = () => (
  <>
    <Label htmlFor="project-name">Project name</Label>
    <input id="project-name" />
  </>
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `disabled` | `boolean` | no |  |  |
| `error` | `boolean` | no |  |  |
| `htmlFor` | `string` | no |  |  |

Also accepts the native attributes of `HTMLLabelElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLLabelElement`).

## Common mistakes

- Click UI fields render their own label from the `label` prop; do not add a second `Label`.
