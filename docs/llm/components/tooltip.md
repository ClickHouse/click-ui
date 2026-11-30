# Tooltip

> A short text hint that appears when its trigger is hovered or focused.

- Import: `import { Tooltip } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Tooltip`
- Family: Display (Storybook `Display/Tooltip`)
- Source: `src/components/Tooltip/Tooltip.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/tooltip`

## Usage

```tsx
import { IconButton, Tooltip } from '@clickhouse/click-ui';

export const Example = () => (
  <Tooltip>
    <Tooltip.Trigger asChild>
      <IconButton
        icon="copy"
        type="ghost"
        aria-label="Copy"
      />
    </Tooltip.Trigger>
    <Tooltip.Content
      side="top"
      showArrow
    >
      Copy to clipboard
    </Tooltip.Content>
  </Tooltip>
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `delayDuration` | `number` | no |  | Milliseconds the pointer rests on the trigger before the tooltip opens. |
| `disabled` | `boolean` | no |  | Stops the tooltip from opening. The trigger keeps working. |
| `disableHoverableContent` | `boolean` | no |  | **No effect.** Accepted for compatibility with the Radix-based Tooltip. Has no effect. |
| `defaultOpen` | `boolean` | no |  | Whether the tooltip starts open, when uncontrolled. Inherited from the UI SDK part. |
| `onOpenChange` | `((open: boolean, details: ChangeDetails<TooltipOpenChangeReason>) => void)` | no |  | Runs when the tooltip wants to open or close. `details.reason` says why, and `details.cancel()` stops it. Inherited from the UI SDK part. |
| `open` | `boolean` | no |  | Whether the tooltip is open. Pass it to control the tooltip. Inherited from the UI SDK part. |

## Parts

Render the parts inside `<Tooltip>`.

### Tooltip.Content

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `avoidCollisions` | `boolean` | no |  | **Deprecated.** Accepted for compatibility with the Radix-based Tooltip. Has no effect: the tooltip always avoids collisions. |
| `children` | `ReactNode` | no |  |  |
| `collisionBoundary` | `Element \| null \| Array<Element \| null>` | no |  | **Deprecated.** Accepted for compatibility with the Radix-based Tooltip. Has no effect: the viewport is the boundary. |
| `collisionPadding` | `number \| Partial<Record<TooltipSide, number>>` | no |  | Distance in pixels kept from the viewport edges. The per-side object form is deprecated: its largest value applies to every side. |
| `container` | `HTMLElement \| null` | no |  | Element the tooltip renders into. Defaults to the `PortalProvider` container, then `document.body`. |
| `forceMount` | `true` | no |  | **Deprecated.** Accepted for compatibility with the Radix-based Tooltip. Has no effect: the content stays mounted while closed. |
| `hideWhenDetached` | `boolean` | no |  | **Deprecated.** Accepted for compatibility with the Radix-based Tooltip. Has no effect: the tooltip closes when its trigger is hidden. |
| `maxWidth` | `string` | no |  |  |
| `onEscapeKeyDown` | `(event: KeyboardEvent) => void` | no |  | **Deprecated.** Use `onOpenChange` on `Tooltip` and its `details.reason`. Runs before an Escape press closes the tooltip; `preventDefault()` keeps it open. |
| `onPointerDownOutside` | `(event: CustomEvent<{ originalEvent: Event }>) => void` | no |  | **Deprecated.** Use `onOpenChange` on `Tooltip` and its `details.reason`. Runs before a press outside closes the tooltip; `preventDefault()` keeps it open. |
| `showArrow` | `boolean` | no |  |  |
| `sticky` | `'partial' \| 'always'` | no |  | **Deprecated.** Accepted for compatibility with the Radix-based Tooltip. Has no effect. |
| `align` | `'start' \| 'center' \| 'end'` | no |  | How the popup lines up with the anchor along that side. `start` and `end` follow the reading direction. How the tooltip lines up with the trigger along that side. Inherited from the UI SDK part. |
| `alignOffset` | `number` | no |  | Shift along the anchor, in pixels. Shift along the trigger, in pixels. Inherited from the UI SDK part. |
| `side` | `'top' \| 'bottom' \| 'left' \| 'right' \| 'start' \| 'end'` | no |  | Which side of the anchor the popup opens on. Flips to the other side when there isn't room. Which side of the trigger the tooltip opens on. Inherited from the UI SDK part. |
| `sideOffset` | `number` | no | `6` | Gap between the anchor and the popup, in pixels. Gap between the trigger and the tooltip, in pixels. Inherited from the UI SDK part. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

### Tooltip.Trigger

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `asChild` | `boolean` | no |  | Use the single child element as the trigger instead of wrapping it in a `div`. The child must forward `ref` and props. |
| `ref` | `Ref<HTMLElement>` | no |  |  |

Also accepts the native attributes of `HTMLElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLElement`.

## Types

Types the props above refer to, as declared in the source:

```ts
type TooltipSide = 'top' | 'right' | 'bottom' | 'left';
```

## Data attributes

Click UI's own styles select on these attributes (`src/components/Tooltip/Tooltip.module.css`), so they are present on the rendered elements:

- `data-side` (`bottom`, `left`, `right`, `top`)

Set by the UI SDK parts this component renders (the slot selector is the `data-slot` UI SDK gives the part):

| UI SDK part | Slot selector | State attributes |
| --- | --- | --- |
| `TooltipContent` | `[data-slot="tooltip-content"]` | `data-closed`, `data-open`, `data-starting-style`, `data-ending-style`, `data-side` (`top`, `right`, `bottom`, `left`), `data-align` (`start`, `center`, `end`) |
| `TooltipArrow` | `[data-slot="tooltip-arrow"]` | `data-closed`, `data-open`, `data-side` (`top`, `right`, `bottom`, `left`), `data-align` (`start`, `center`, `end`), `data-arrow-clamped` |

## Keyboard and accessibility

Keyboard, from the UI SDK `tooltip` behaviour:

| Key | Does |
| --- | --- |
| Tab | Focus on the trigger opens the tooltip at once; focus leaving it closes the tooltip |
| Escape | Closes the tooltip and leaves focus on the trigger, without closing a dialog or menu around it |
| Enter, Space | Presses the trigger and closes the tooltip; on a `toggleable` trigger, opens and closes it |

Full accessibility notes and the tested behaviour list: `node_modules/@ui-sdk/react/docs/components/tooltip.md`.

- The content has `role="tooltip"` and names or describes the trigger.
- The tooltip opens on hover and on keyboard focus. Without `asChild`, `Tooltip.Trigger` wraps its children in a `div`; put a focusable control inside it, or use `asChild` on one, so keyboard users can open the tooltip.

## Common mistakes

- `disableHoverableContent` is still accepted but has no effect; the prop table says why. Do not pass it in new code.
- `avoidCollisions`, `collisionBoundary`, `forceMount`, `hideWhenDetached`, `sticky` of `Tooltip.Content` are still accepted but have no effect; the prop table says why. Do not pass them in new code.
- `onEscapeKeyDown`, `onPointerDownOutside` of `Tooltip.Content` are deprecated.
- The parts (`Tooltip.Content`, `Tooltip.Trigger`) are properties of `Tooltip`, not separate exports, and only work inside `<Tooltip>`.
- The content is in the DOM while the tooltip is closed, hidden. In tests assert with `toBeVisible()`, not `toBeInTheDocument()`, and do not use `queryByText(...)` to check that it is closed.
- Tooltips hold text only. Interactive content goes in a `Popover`.
- The open delay is `delayDuration` (milliseconds), or `config.tooltip.delayDuration` on `ClickUIProvider` for all tooltips.
