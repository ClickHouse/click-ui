# Toast

> A short notification that appears at the edge of the page and dismisses itself.

- Import: `import { Toast } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Toast`
- Family: Display (Storybook `Display/Toast`)
- Source: `src/components/Toast/Toast.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/toast`
- Renders these Click UI components: [Button](./button.md), [IconButton](./icon-button.md)

## Usage

```tsx
import { Button, useToast } from '@clickhouse/click-ui';

export const Example = () => {
  const { createToast } = useToast();
  return (
    <Button
      label="Save"
      onClick={() =>
        createToast({
          title: 'Settings saved',
          description: 'Your changes are live.',
          type: 'success',
        })
      }
    />
  );
};
```

Show a toast by calling `createToast` from `useToast()` inside `ClickUIProvider`. Outside React (in a store or a fetch helper) import the standalone `createToast` from the package; it needs a mounted `ClickUIProvider` to show anything.

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `title` | `string` | yes |  |  |
| `actions` | `readonly (ButtonProps & { altText: string })[]` | no |  | Each action closes the toast when pressed. `altText` is only used as the list key. |
| `align` | `'start' \| 'end'` | no |  |  |
| `defaultOpen` | `boolean` | no |  | **Deprecated.** Accepted for compatibility with the Radix-based Toast. Has no effect. |
| `description` | `ReactNode` | no |  |  |
| `duration` | `number` | no |  | Milliseconds before it closes; `Infinity` keeps it until dismissed. Defaults to the provider's `duration`. |
| `forceMount` | `true` | no |  | **Deprecated.** Accepted for compatibility with the Radix-based Toast. Has no effect. |
| `id` | `string` | no |  | Creating a toast with the id of one still showing updates it in place. Also the `id` of the toast element. |
| `onClose` | `(open: boolean) => void` | no |  | Called with `false` when the toast closes. Same as `onOpenChange`. |
| `onEscapeKeyDown` | `(event: KeyboardEvent) => void` | no |  | **Deprecated.** Accepted for compatibility with the Radix-based Toast. Has no effect: use `onOpenChange`. |
| `onOpenChange` | `(open: boolean) => void` | no |  | Called with `false` when the user, an action or the timer closes the toast. |
| `onPause` | `() => void` | no |  | **Deprecated.** Accepted for compatibility with the Radix-based Toast. Has no effect. |
| `onResume` | `() => void` | no |  | **Deprecated.** Accepted for compatibility with the Radix-based Toast. Has no effect. |
| `onSwipeCancel` | `(event: ToastSwipeEvent) => void` | no |  | **Deprecated.** Accepted for compatibility with the Radix-based Toast. Has no effect. |
| `onSwipeEnd` | `(event: ToastSwipeEvent) => void` | no |  | **Deprecated.** Accepted for compatibility with the Radix-based Toast. Has no effect. |
| `onSwipeMove` | `(event: ToastSwipeEvent) => void` | no |  | **Deprecated.** Accepted for compatibility with the Radix-based Toast. Has no effect. |
| `onSwipeStart` | `(event: ToastSwipeEvent) => void` | no |  | **Deprecated.** Accepted for compatibility with the Radix-based Toast. Has no effect. |
| `open` | `boolean` | no | `true` | **Deprecated.** Mount and unmount `Toast` instead. `false` hides a rendered `Toast`; `createToast` ignores it. |
| `toastType` | `'foreground' \| 'background'` | no |  | Screen readers announce `foreground` (the default) at once and `background` at the next pause. |
| `type` | `'danger' \| 'warning' \| 'default' \| 'success'` | no |  |  |

Also accepts the native attributes of `HTMLLIElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type ToastType = 'danger' | 'warning' | 'default' | 'success';

interface ButtonProps extends React.HTMLAttributes<HTMLButtonElement> {
  // TODO: The type prop ('primary' | 'secondary' | 'empty' | 'danger') shadows the native <button type="submit|reset|button"> attribute. Since type is destructured before ...delegated, consumers can never pass type="submit" for form submission. Consider renaming the visual variant prop to variant (consistent with the CSS class names button_primary etc.). This is a public API problem!
  /** The visual style variant of the button */
  type?: ButtonType;
  // TODO: A workaround to fix native prop shadowing by the `type` prop. Refactor in the next major update.
  /** Used for native button type attribute  */
  htmlType?: React.ButtonHTMLAttributes<HTMLButtonElement>['type'];
  disabled?: boolean;
  label?: string;
  iconLeft?: IconName;
  iconRight?: IconName;
  align?: Alignment;
  fillWidth?: boolean;
  loading?: boolean;
  autoFocus?: boolean;
}

type ButtonType = 'primary' | 'secondary' | 'empty' | 'danger';

type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type Alignment = 'center' | 'left';

type ToastAlignment = 'start' | 'end';

type ToastSwipeEvent = CustomEvent<{
  originalEvent: PointerEvent;
  delta: { x: number; y: number };
}>;
```

## Data attributes

Click UI's own styles select on these attributes (`src/components/Toast/Toast.module.css`), so they are present on the rendered elements:

- `data-ending-style`
- `data-slot` (`toast-list`)
- `data-starting-style`
- `data-swipe-direction` (`down`, `left`, `right`)
- `data-swiping`

Set by the UI SDK parts this component renders (the slot selector is the `data-slot` UI SDK gives the part):

| UI SDK part | Slot selector | State attributes |
| --- | --- | --- |
| `ToastRegion` | `[data-slot="toast-region"]` | `data-side` (`top`, `bottom`), `data-align` (`start`, `center`, `end`), `data-expanded`, `data-keyboard` |
| `Toast` | `[data-slot="toast"]` | `data-type` (`default`, `success`, `error`, `info`, `warning`, `loading`), `data-front`, `data-expanded`, `data-starting-style`, `data-ending-style` |

## Keyboard and accessibility

Keyboard, from the tested behaviour of the UI SDK `toast` behaviour:

- F6 moves focus to the newest toast, and again back where it was.
- The shortcut is configurable.
- The region names its shortcut.
- When the focused toast closes, focus goes to the next one, then back where it was.

Full accessibility notes and the tested behaviour list: `node_modules/@ui-sdk/react/docs/components/toast.md`.

- Toasts are announced by the live region of the provider. Do not use a toast for an error the user must act on; show it next to the control instead.

## Common mistakes

- `defaultOpen`, `forceMount`, `onEscapeKeyDown`, `onPause`, `onResume`, `onSwipeCancel`, `onSwipeEnd`, `onSwipeMove`, `onSwipeStart` are still accepted but have no effect; the prop table says why. Do not pass them in new code.
- `open` is deprecated.
- Do not render `<Toast>` yourself: it only works inside the toast region that the provider owns.
- `useToast` throws outside `ClickUIProvider`.
- `duration` is in milliseconds.
