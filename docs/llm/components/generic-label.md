# GenericLabel

> A plain `<label>` with Click UI text styles, for checkbox-like controls.

- Import: `import { GenericLabel } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/GenericLabel`
- Family: Forms (Storybook `Forms/GenericLabel`)
- Source: `src/components/GenericLabel/GenericLabel.tsx`

## Usage

```tsx
import { GenericLabel } from '@clickhouse/click-ui';

export const Example = () => (
  <>
    <input
      id="subscribe"
      type="checkbox"
    />
    <GenericLabel htmlFor="subscribe">Subscribe to updates</GenericLabel>
  </>
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `disabled` | `boolean` | no |  |  |
| `htmlFor` | `string` | no |  |  |

Also accepts the native attributes of `HTMLLabelElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLLabelElement`).

## Common mistakes

- For the label above a field use `Label`, or the `label` prop of the field.
