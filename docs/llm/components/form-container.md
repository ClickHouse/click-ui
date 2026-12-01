# FormContainer

> Adds a label and an error message around a custom form control.

- Import: `import { FormContainer } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/FormContainer`
- Family: Forms (Storybook `Forms/FormContainer`)
- Source: `src/components/FormContainer/FormContainer.tsx`
- Renders these Click UI components: [Label](./label.md)

## Usage

```tsx
import { FormContainer } from '@clickhouse/click-ui';

export const Example = () => (
  <FormContainer
    htmlFor="timezone"
    label="Time zone"
  >
    <select id="timezone">
      <option value="utc">UTC</option>
    </select>
  </FormContainer>
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | yes |  |  |
| `htmlFor` | `string` | yes |  |  |
| `addLabelPadding` | `boolean` | no |  |  |
| `dir` | `'start' \| 'end'` | no |  |  |
| `error` | `ReactNode` | no |  |  |
| `label` | `ReactNode` | no |  |  |
| `orientation` | `'horizontal' \| 'vertical'` | no |  |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type Orientation = 'horizontal' | 'vertical';

type HorizontalDirection = 'start' | 'end';
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLDivElement`).

## Common mistakes

- `error` takes the message to show (`error="Name is required"`). There is no separate `errorMessage` or `helperText` prop, and `error={true}` marks the field invalid without showing any text.
- `htmlFor` must match the `id` of the control inside.
- Click UI fields (`TextField`, `Select`, …) already have `label` and `error`; do not wrap them.
