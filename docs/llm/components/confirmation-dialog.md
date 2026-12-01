# ConfirmationDialog

> A ready-made modal dialog that asks the user to confirm or cancel an action.

- Import: `import { ConfirmationDialog } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/ConfirmationDialog`
- Family: Display (Storybook `Display/ConfirmationDialog`)
- Source: `src/components/ConfirmationDialog/ConfirmationDialog.tsx`
- Renders these Click UI components: [Container](./container.md), [Dialog](./dialog.md), [Separator](./separator.md), [Text](./text.md)

## Usage

```tsx
import { Button, ConfirmationDialog } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        type="danger"
        label="Delete service"
        onClick={() => setOpen(true)}
      />
      <ConfirmationDialog
        open={open}
        title="Delete service?"
        message="This cannot be undone."
        primaryActionType="danger"
        primaryActionLabel="Delete"
        onConfirm={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      />
    </>
  );
};
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `title` | `string` | yes |  |  |
| `children` | `ReactNode` | no |  |  |
| `disabled` | `boolean` | no |  |  |
| `loading` | `boolean` | no |  |  |
| `message` | `string` | no |  |  |
| `onCancel` | `() => void` | no |  |  |
| `onConfirm` | `(() => void) \| (() => Promise<void>)` | no |  |  |
| `open` | `boolean` | no |  |  |
| `primaryActionLabel` | `string` | no | `'Confirm'` |  |
| `primaryActionType` | `'primary' \| 'danger'` | no | `'primary'` |  |
| `secondaryActionLabel` | `string` | no | `'Cancel'` |  |
| `showClose` | `boolean` | no |  |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type DialogPrimaryAction = 'primary' | 'danger';
```

## Data attributes

No state data attributes.

`data-testid` values set by the component: `${testId}`.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLDivElement`).

## Common mistakes

- It is controlled only: there is no trigger part. Keep `open` in state and set it to `false` in `onConfirm` and `onCancel`.
- For any other dialog content, compose `Dialog` instead.
