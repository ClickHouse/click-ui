# Button

> A button with a text label, optional icons and a loading state.

- Import: `import { Button } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Button`
- Family: Buttons (Storybook `Buttons/Button`)
- Source: `src/components/Button/Button.tsx`

## Usage

```tsx
import { Button } from '@clickhouse/click-ui';

export const Example = () => (
  <Button
    type="primary"
    label="Save changes"
    iconLeft="check"
    onClick={() => console.log('saved')}
  />
);
```

To submit a form, set the native type with `htmlType`: `<Button label="Create" htmlType="submit" />`.

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `align` | `'center' \| 'left'` | no | `'center'` |  |
| `autoFocus` | `boolean` | no |  |  |
| `disabled` | `boolean` | no |  |  |
| `fillWidth` | `boolean` | no |  |  |
| `htmlType` | `'button' \| 'reset' \| 'submit'` | no |  | Used for native button type attribute. |
| `iconLeft` | `IconName` | no |  |  |
| `iconRight` | `IconName` | no |  |  |
| `label` | `string` | no |  |  |
| `loading` | `boolean` | no | `false` |  |
| `type` | `'primary' \| 'secondary' \| 'empty' \| 'danger'` | no | `'primary'` | The visual style variant of the button. |

Also accepts the native attributes of `HTMLButtonElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLButtonElement`.

## Types

Types the props above refer to, as declared in the source:

```ts
type ButtonType = 'primary' | 'secondary' | 'empty' | 'danger';

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type Alignment = 'center' | 'left';
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

- `loading` disables the button and sets `aria-busy`.
- `disabled` sets both `disabled` and `aria-disabled="true"`.

## Common mistakes

- Pass the text as `label`. `children` is only rendered when `label` is not set, so `<Button label="A">B</Button>` shows "A".
- `type="submit"` is a type error. `type` is the visual variant; the native button type is `htmlType`, and it is not set by default, so a `Button` inside a `<form>` submits it unless you pass `htmlType="button"`.
- `iconLeft` and `iconRight` take an icon name (`IconName`), not an element.
- For a button with only an icon, use `IconButton` with an `aria-label`.
