# Popover

> A floating panel of content that opens when its trigger is pressed.

- Import: `import { Popover } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Popover`
- Family: Display (Storybook `Display/Popover`)
- Source: `src/components/Popover/Popover.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/popover`
- Renders these Click UI components: [Button](./button.md), [IconButton](./icon-button.md)

## Usage

```tsx
import { Button, Popover, Text } from '@clickhouse/click-ui';

export const Example = () => (
  <Popover>
    <Popover.Trigger asChild>
      <Button
        type="secondary"
        label="Filters"
      />
    </Popover.Trigger>
    <Popover.Content
      showArrow
      showClose
    >
      <Text>Filter options go here.</Text>
    </Popover.Content>
  </Popover>
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `defaultOpen` | `boolean` | no |  | Whether the popover starts open, when uncontrolled. Inherited from the UI SDK part. |
| `modal` | `'trap-focus' \| boolean` | no |  | `false`: the rest of the page stays usable, and focus leaving the popover closes it. `true`: also traps focus, locks scroll and makes the rest of the page inert, and an outside press only closes the popover. `"trap-focus"`: traps focus but leaves the page scrollable and clickable. Inherited from the UI SDK part. |
| `onOpenChange` | `((open: boolean, details: ChangeDetails<PopoverOpenChangeReason>) => void)` | no |  | Runs when the popover wants to open or close. `details.reason` says why, and `details.cancel()` stops it. Inherited from the UI SDK part. |
| `open` | `boolean` | no |  | Whether the popover is open. Pass it to control the popover. Inherited from the UI SDK part. |

## Parts

Render the parts inside `<Popover>`.

### Popover.Content

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `avoidCollisions` | `boolean` | no |  | **No effect.** Accepted for compatibility with the Radix-based component. Has no effect: the popup always flips and shifts to stay in view. |
| `children` | `ReactNode` | no |  |  |
| `className` | `string` | no |  |  |
| `container` | `HTMLElement \| null` | no |  | Custom container element for the popover. |
| `forceMount` | `true` | no |  | Keeps the closed popover in the DOM, hidden. |
| `hideWhenDetached` | `boolean` | no |  | **No effect.** Accepted for compatibility with the Radix-based component. Has no effect: the popup closes when its anchor stops rendering. |
| `onCloseAutoFocus` | `(event: Event) => void` | no |  | Runs when the popup closes with focus inside it. `event.preventDefault()` stops focus returning to the trigger: it stays where the handler moved it, or goes nowhere when the handler did not move it. |
| `onEscapeKeyDown` | `(event: KeyboardEvent) => void` | no |  | Runs when Escape is about to close the popup. `event.preventDefault()` keeps it open. |
| `onFocusOutside` | `(event: OutsideEvent) => void` | no |  | Runs when focus leaving is about to close the popup. `event.preventDefault()` keeps it open. |
| `onInteractOutside` | `(event: OutsideEvent) => void` | no |  | Runs for an outside press and for focus leaving. `event.preventDefault()` keeps the popup open. |
| `onOpenAutoFocus` | `(event: Event) => void` | no |  | Runs before focus moves into the popover. `event.preventDefault()` leaves focus where it is. |
| `onPointerDownOutside` | `(event: OutsideEvent) => void` | no |  | Runs when a press outside is about to close the popup. `event.preventDefault()` keeps it open. |
| `showArrow` | `boolean` | no |  | Whether to show an arrow pointing to the trigger element. |
| `showClose` | `boolean` | no |  | Whether to show a close button in the popover. |
| `sticky` | `'partial' \| 'always'` | no |  | **No effect.** Accepted for compatibility with the Radix-based component. Has no effect. |
| `style` | `CSSProperties` | no |  |  |
| `align` | `'start' \| 'center' \| 'end'` | no |  | How the popup lines up with the anchor along that side. `start` and `end` follow the reading direction. How the popover lines up with the trigger along that side. Inherited from the UI SDK part. |
| `alignOffset` | `number` | no |  | Shift along the anchor, in pixels. Shift along the trigger, in pixels. Inherited from the UI SDK part. |
| `side` | `'top' \| 'bottom' \| 'left' \| 'right' \| 'start' \| 'end'` | no |  | Which side of the anchor the popup opens on. Flips to the other side when there isn't room. Which side of the trigger the popover opens on. Inherited from the UI SDK part. |
| `sideOffset` | `number` | no | `4` | Gap between the anchor and the popup, in pixels. Gap between the trigger and the popover, in pixels. Inherited from the UI SDK part. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

### Popover.Trigger

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `anchor` | `ReactNode` | no |  | Element the popover is positioned against instead of the trigger. It must forward `ref`. |
| `asChild` | `boolean` | no |  | Use the single child element as the trigger instead of wrapping it in a `div`. The child must be focusable and forward `ref` and props. |
| `ref` | `Ref<HTMLElement>` | no |  |  |
| `disabled` | `boolean` | no |  | Native attribute. |
| `type` | `'submit' \| 'reset' \| 'button'` | no |  | Native attribute. |

Also accepts the native attributes of `HTMLElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLElement`.

## Types

Types the props above refer to, as declared in the source:

```ts
type OutsideEvent = CustomEvent<{ originalEvent: Event | undefined }>;
```

## Data attributes

Set by the UI SDK parts this component renders (the slot selector is the `data-slot` UI SDK gives the part):

| UI SDK part | Slot selector | State attributes |
| --- | --- | --- |
| `PopoverTrigger` | `[data-slot="popover-trigger"]` | `data-closed`, `data-disabled`, `data-open` |
| `PopoverContent` | `[data-slot="popover-content"]` | `data-closed`, `data-presentation` (`popover`, `sheet`), `data-open`, `data-starting-style`, `data-ending-style`, `data-side` (`top`, `right`, `bottom`, `left`), `data-align` (`start`, `center`, `end`) |

## Keyboard and accessibility

Full accessibility notes and the tested behaviour list: `node_modules/@ui-sdk/react/docs/components/popover.md`.

- Without `asChild`, `Popover.Trigger` wraps its children in a `div` that becomes the trigger. With `asChild`, the single child is the trigger and must be focusable and forward `ref` and props (a `Button` or `IconButton` does).

## Common mistakes

- `avoidCollisions`, `hideWhenDetached`, `sticky` of `Popover.Content` are still accepted but have no effect; the prop table says why. Do not pass them in new code.
- The parts (`Popover.Content`, `Popover.Trigger`) are properties of `Popover`, not separate exports, and only work inside `<Popover>`.
- For a list of actions use `Dropdown`; for a text hint use `Tooltip`; for a task that blocks the page use `Dialog`.
