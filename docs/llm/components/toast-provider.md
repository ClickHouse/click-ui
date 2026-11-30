# ToastProvider

> The toast region. `ClickUIProvider` already renders one.

- Import: `import { ToastProvider } from '@clickhouse/click-ui';`
- Family: Setup
- Source: `src/components/Toast/Toast.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/toast`
- Renders these Click UI components: [Button](./button.md), [IconButton](./icon-button.md)

## Usage

```tsx
import { ClickUIProvider, Text } from '@clickhouse/click-ui';

export const App = () => (
  <ClickUIProvider
    theme="light"
    config={{ toast: { align: 'end', duration: 4000 } }}
  >
    <Text>Toasts created below use these settings.</Text>
  </ClickUIProvider>
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `align` | `'start' \| 'end'` | no | `'end'` | Bottom corner the toasts sit in; follows the writing direction. Defaults to `end`. |
| `children` | `ReactNode` | no |  |  |
| `duration` | `number` | no | `5000` | Milliseconds a toast shows unless it sets its own. Defaults to `5000`. |
| `label` | `string` | no | `Notifications` | Accessible name of the toast region. Defaults to `Notifications`. |
| `swipeDirection` | `'right' \| 'left' \| 'up' \| 'down'` | no |  | **Deprecated.** No effect. Toasts swipe down or toward the edge they are aligned to. |
| `swipeThreshold` | `number` | no |  | **Deprecated.** No effect. The swipe distance is fixed. |

## Types

Types the props above refer to, as declared in the source:

```ts
type ToastAlignment = 'start' | 'end';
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

## Common mistakes

- `swipeDirection`, `swipeThreshold` are still accepted but have no effect; the prop table says why. Do not pass them in new code.
- Do not add a `ToastProvider` inside `ClickUIProvider`; configure the built-in one with `config.toast`, as the example does.
