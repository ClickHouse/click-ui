# Dialog

> A modal dialog composed from a trigger, content with a title, and close buttons.

- Import: `import { Dialog } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Dialog`
- Family: Display (Storybook `Display/Dialog`)
- Source: `src/components/Dialog/Dialog.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/dialog`
- Renders these Click UI components: [Button](./button.md), [Spacer](./spacer.md)

## Usage

```tsx
import { Button, Container, Dialog, Text } from '@clickhouse/click-ui';
import { useState } from 'react';

export const Example = () => {
  const [open, setOpen] = useState(false);
  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <Dialog.Trigger asChild>
        <Button label="Rename service" />
      </Dialog.Trigger>
      <Dialog.Content
        title="Rename service"
        showClose
      >
        <Text>The new name is visible to everyone in the organization.</Text>
        <Container
          justifyContent="end"
          gap="sm"
        >
          <Dialog.Close label="Cancel" />
          <Button
            label="Rename"
            onClick={() => setOpen(false)}
          />
        </Container>
      </Dialog.Content>
    </Dialog>
  );
};
```

Uncontrolled also works: leave out `open` and `onOpenChange` and the trigger and `Dialog.Close` open and close it.

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | yes |  |  |
| `defaultOpen` | `boolean` | no |  |  |
| `modal` | `boolean` | no | `true` | Defaults to `true`: the page behind is inert and focus stays inside. `false` leaves the page usable: Escape and a press outside still close the dialog, but moving focus out of it (with Tab, for example) does not. |
| `onOpenChange` | `(open: boolean, details: DialogOpenChangeDetails) => void` | no |  | `details.reason` says what asked for the change, such as `escape-key`. |
| `open` | `boolean` | no |  |  |

## Parts

Render the parts inside `<Dialog>`.

### Dialog.Close

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `align` | `'center' \| 'left'` | no |  |  |
| `autoFocus` | `boolean` | no |  |  |
| `disabled` | `boolean` | no |  |  |
| `fillWidth` | `boolean` | no |  |  |
| `htmlType` | `'button' \| 'reset' \| 'submit'` | no |  | Used for native button type attribute. |
| `iconLeft` | `IconName` | no |  |  |
| `iconRight` | `IconName` | no |  |  |
| `label` | `string` | no | `'Close'` |  |
| `loading` | `boolean` | no |  |  |
| `type` | `'primary' \| 'secondary' \| 'empty' \| 'danger'` | no | `'secondary'` | The visual style variant of the button. |

Also accepts the native attributes of `HTMLButtonElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

### Dialog.Content

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | yes |  |  |
| `asChild` | `boolean` | no |  | **No effect.** Accepted for compatibility with the Radix-based Dialog. Has no effect. |
| `container` | `HTMLElement \| null` | no |  | Element to render the dialog into. By default it renders in place, in the top layer. |
| `description` | `string` | no |  |  |
| `finalFocus` | `DialogFinalFocus` | no |  | Where focus goes when the dialog closes. Defaults to the trigger. |
| `forceMount` | `true` | no |  | Keeps the content in the page, hidden, while the dialog is closed. |
| `initialFocus` | `DialogInitialFocus` | no |  | Where focus goes when the dialog opens. Defaults to its first focusable element. |
| `onClose` | `() => void` | no |  |  |
| `onCloseAutoFocus` | `(event: Event) => void` | no |  | Runs before focus leaves the closing dialog. `preventDefault()` stops focus returning to the trigger: it stays where the handler moved it, or goes nowhere when the handler did not move it. |
| `onEscapeKeyDown` | `(event: KeyboardEvent) => void` | no |  | Runs when Escape asks to close the dialog. `preventDefault()` keeps it open. |
| `onFocusOutside` | `(event: CustomEvent) => void` | no |  | Accepted for compatibility with the Radix-based Dialog. Never called: focus leaving a non-modal dialog no longer closes it. |
| `onInteractOutside` | `(event: CustomEvent) => void` | no |  | Runs after `onPointerDownOutside`, for a press outside only: focus moving out does not call it. `preventDefault()` keeps the dialog open. `event.target` is the element that was pressed. |
| `onOpenAutoFocus` | `(event: Event) => void` | no |  | Runs before focus moves into the dialog. `preventDefault()` keeps focus where the handler left it. |
| `onPointerDownOutside` | `(event: CustomEvent) => void` | no |  | Runs when a press outside asks to close the dialog. `preventDefault()` keeps it open. `event.target` is the element that was pressed. |
| `reducePadding` | `boolean` | no | `false` |  |
| `showClose` | `boolean` | no |  |  |
| `showOverlay` | `boolean` | no | `true` |  |
| `title` | `string` | no |  | Native attribute. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

### Dialog.Trigger

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | yes |  |  |
| `asChild` | `boolean` | no |  | Use the single child element as the trigger instead of wrapping it in a `button`. |
| `disabled` | `boolean` | no |  | Native attribute. |

Also accepts the native attributes of `HTMLButtonElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type ButtonType = 'primary' | 'secondary' | 'empty' | 'danger';

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type Alignment = 'center' | 'left';
```

## Data attributes

Set by the UI SDK parts this component renders (the slot selector is the `data-slot` UI SDK gives the part):

| UI SDK part | Slot selector | State attributes |
| --- | --- | --- |
| `DialogTrigger` | `[data-slot="dialog-trigger"]` | `data-closed`, `data-disabled`, `data-open` |
| `DialogBackdrop` | `[data-slot="dialog-backdrop"]` | `data-closed`, `data-open`, `data-starting-style`, `data-ending-style` |
| `DialogContent` | `[data-slot="dialog-content"]` | `data-closed`, `data-presentation` (`dialog`, `sheet`), `data-open`, `data-starting-style`, `data-ending-style`, `data-keyboard` |
| `DialogClose` | `[data-slot="dialog-close"]` | `data-disabled`, `data-pending` |

`data-testid` values set by the component: `click-dialog-close`, `click-dialog-contentarea`, `click-dialog-title`.

## Keyboard and accessibility

Keyboard, from the UI SDK `dialog` behaviour:

| Key | Does |
| --- | --- |
| Enter, Space | On the trigger, opens the dialog |
| Tab, Shift+Tab | Moves through the dialog's controls, staying inside while it's modal |
| Escape | Closes the topmost dialog and returns focus to its trigger |
| A trigger's shortcut | Opens its dialog from anywhere on the page |

Full accessibility notes and the tested behaviour list: `node_modules/@ui-sdk/react/docs/components/dialog.md`.

- Always pass `title` to `Dialog.Content`: it renders the heading that names the dialog.
- `showClose` adds the close button in the top corner.

## Common mistakes

- `asChild` of `Dialog.Content` is still accepted but has no effect; the prop table says why. Do not pass it in new code.
- The parts (`Dialog.Close`, `Dialog.Content`, `Dialog.Trigger`) are properties of `Dialog`, not separate exports, and only work inside `<Dialog>`.
- The heading is the `title` prop of `Dialog.Content`. There is no `Dialog.Title` or `Dialog.Header` part.
- Without `asChild`, `Dialog.Trigger` renders its own `<button>`; do not put a `Button` inside it. With `asChild`, pass exactly one element that forwards `ref` and props, such as `Button`.
- `Dialog.Close` is a `Button` (default label "Close", `type="secondary"`) that closes the dialog. An action button that should close it needs `onClick={() => setOpen(false)}`.
- A dialog that only confirms an action is `ConfirmationDialog`.
