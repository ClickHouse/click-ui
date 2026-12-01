# HoverCard

> A card of extra detail that opens when the pointer rests on its trigger.

- Import: `import { HoverCard } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/HoverCard`
- Family: Display (Storybook `Display/HoverCard`)
- Source: `src/components/HoverCard/HoverCard.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/hover-card`

## Usage

```tsx
import { HoverCard, Link, Text } from '@clickhouse/click-ui';

export const Example = () => (
  <HoverCard>
    <HoverCard.Trigger>
      <Link href="https://clickhouse.com">ClickHouse</Link>
    </HoverCard.Trigger>
    <HoverCard.Content showArrow>
      <Text>An open-source column-oriented database.</Text>
    </HoverCard.Content>
  </HoverCard>
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `openDelay` | `number` | no | `700` | Milliseconds the pointer rests on the trigger before the card opens. Defaults to `700`. Same as `delay`. |
| `defaultOpen` | `boolean` | no |  | Whether the card starts open, when uncontrolled. Inherited from the UI SDK part. |
| `disabled` | `boolean` | no |  | Stops the card from opening. The trigger keeps working as a link. Inherited from the UI SDK part. |
| `onOpenChange` | `((open: boolean, details: ChangeDetails<HoverCardOpenChangeReason>) => void)` | no |  | Runs when the card wants to open or close. `details.reason` says why, and `details.cancel()` stops it. Inherited from the UI SDK part. |
| `open` | `boolean` | no |  | Whether the card is open. Pass it to control the card. Inherited from the UI SDK part. |

## Parts

Render the parts inside `<HoverCard>`.

### HoverCard.Content

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | yes |  |  |
| `avoidCollisions` | `boolean` | no |  | **No effect.** Accepted for compatibility with the Radix-based component. Has no effect: the popup always flips and shifts to stay in view. |
| `className` | `string` | no |  |  |
| `container` | `HTMLElement \| null` | no |  |  |
| `forceMount` | `true` | no |  | Keeps the closed card in the DOM, hidden. |
| `hideWhenDetached` | `boolean` | no |  | **No effect.** Accepted for compatibility with the Radix-based component. Has no effect: the popup closes when its anchor stops rendering. |
| `onEscapeKeyDown` | `(event: KeyboardEvent) => void` | no |  | Runs when Escape is about to close the popup. `event.preventDefault()` keeps it open. |
| `onFocusOutside` | `(event: OutsideEvent) => void` | no |  | Runs when focus leaving is about to close the popup. `event.preventDefault()` keeps it open. |
| `onInteractOutside` | `(event: OutsideEvent) => void` | no |  | Runs for an outside press and for focus leaving. `event.preventDefault()` keeps the popup open. |
| `onPointerDownOutside` | `(event: OutsideEvent) => void` | no |  | Runs when a press outside is about to close the popup. `event.preventDefault()` keeps it open. |
| `showArrow` | `boolean` | no |  |  |
| `sticky` | `'partial' \| 'always'` | no |  | **No effect.** Accepted for compatibility with the Radix-based component. Has no effect. |
| `style` | `CSSProperties` | no |  |  |
| `align` | `'start' \| 'center' \| 'end'` | no |  | How the popup lines up with the anchor along that side. `start` and `end` follow the reading direction. How the card lines up with the trigger along that side. Inherited from the UI SDK part. |
| `alignOffset` | `number` | no |  | Shift along the anchor, in pixels. Shift along the trigger, in pixels. Inherited from the UI SDK part. |
| `side` | `'top' \| 'bottom' \| 'left' \| 'right' \| 'start' \| 'end'` | no |  | Which side of the anchor the popup opens on. Flips to the other side when there isn't room. Which side of the trigger the card opens on. Inherited from the UI SDK part. |
| `sideOffset` | `number` | no | `0` | Gap between the anchor and the popup, in pixels. Gap between the trigger and the card, in pixels. Inherited from the UI SDK part. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

### HoverCard.Trigger

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `asChild` | `boolean` | no |  | Use the single child element as the trigger instead of rendering an `a`. The child must forward `ref` and props. |
| `children` | `ReactNode` | no |  |  |
| `className` | `string` | no |  |  |
| `style` | `CSSProperties` | no |  |  |
| `href` | `string` | no |  | Native attribute. |
| `target` | `HTMLAttributeAnchorTarget` | no |  | Native attribute. |

Also accepts the native attributes of `HTMLAnchorElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLAnchorElement`.

## Types

Types the props above refer to, as declared in the source:

```ts
type OutsideEvent = CustomEvent<{ originalEvent: Event | undefined }>;
```

## Data attributes

Set by the UI SDK parts this component renders (the slot selector is the `data-slot` UI SDK gives the part):

| UI SDK part | Slot selector | State attributes |
| --- | --- | --- |
| `HoverCardTrigger` | `[data-slot="hover-card-trigger"]` | `data-closed`, `data-open` |
| `HoverCardContent` | `[data-slot="hover-card-content"]` | `data-closed`, `data-open`, `data-starting-style`, `data-ending-style`, `data-side` (`top`, `right`, `bottom`, `left`), `data-align` (`start`, `center`, `end`) |

## Keyboard and accessibility

Keyboard, from the UI SDK `hover-card` behaviour:

| Key | Does |
| --- | --- |
| Tab | On the link, opens the card after `delay`; with the card open, moves into it |
| Enter | Follows the link |
| Escape | Closes the card and leaves focus on the link |

Full accessibility notes and the tested behaviour list: `node_modules/@ui-sdk/react/docs/components/hover-card.md`.

## Common mistakes

- `avoidCollisions`, `hideWhenDetached`, `sticky` of `HoverCard.Content` are still accepted but have no effect; the prop table says why. Do not pass them in new code.
- The parts (`HoverCard.Content`, `HoverCard.Trigger`) are properties of `HoverCard`, not separate exports, and only work inside `<HoverCard>`.
- It opens on hover, so it must not be the only way to reach its content. For content opened by a press use `Popover`.
- For a short text hint use `Tooltip`.
