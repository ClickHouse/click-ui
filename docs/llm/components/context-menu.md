# ContextMenu

> A menu that opens on right-click (or long press) of its trigger area.

- Import: `import { ContextMenu } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/ContextMenu`
- Family: Display (Storybook `Display/ContextMenu`)
- Source: `src/components/ContextMenu/ContextMenu.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/menu`

## Usage

```tsx
import { ContextMenu } from '@clickhouse/click-ui';

export const Example = () => (
  <ContextMenu>
    <ContextMenu.Trigger>
      <div>Right-click this row</div>
    </ContextMenu.Trigger>
    <ContextMenu.Content>
      <ContextMenu.Item
        icon="copy"
        onClick={() => console.log('copy')}
      >
        Copy
      </ContextMenu.Item>
      <ContextMenu.Item
        type="danger"
        onClick={() => console.log('delete')}
      >
        Delete
      </ContextMenu.Item>
    </ContextMenu.Content>
  </ContextMenu>
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `dir` | `'ltr' \| 'rtl'` | no |  | Reading direction of the menu. Defaults to the direction of the surrounding text. |
| `defaultOpen` | `boolean` | no |  | Whether the menu starts open, when uncontrolled. Inherited from the UI SDK part. |
| `modal` | `'pointer' \| boolean` | no |  | `"pointer"`: an outside press only closes the menu. `true`: also locks scroll, traps focus and makes the rest of the page inert. `false`: outside presses reach what they hit. Inherited from the UI SDK part. |
| `onCheckedChange` | `((checked: boolean, details: MenuCheckedChangeDetails) => void)` | no |  | Runs when any checkbox item in the menu or its submenus toggles, with the item's value in `details.value`. Made for data menus. Inherited from the UI SDK part. |
| `onOpenChange` | `((open: boolean, details: ChangeDetails<MenuOpenChangeReason>) => void)` | no |  | Runs when the menu wants to open or close. `details.reason` says why, and `details.cancel()` stops it. Inherited from the UI SDK part. |
| `onValueChange` | `((value: string, details: MenuValueChangeDetails) => void)` | no |  | Runs when any radio group in the menu or its submenus changes, with the group in `details.group`. Made for data menus. Inherited from the UI SDK part. |
| `open` | `boolean` | no |  | Whether the menu is open. Pass it to control the menu. Inherited from the UI SDK part. |

## Parts

Render the parts inside `<ContextMenu>`.

### ContextMenu.Content

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `align` | `string` | no |  | **Deprecated.** The align field have been deprecated. See https://github.com/ClickHouse/click-ui/pull/756/files#diff-801534275d6fc19b60543371f1055838e7d60942fa4005c3ab1623293e10fb7fR24. |
| `avoidCollisions` | `boolean` | no |  | **No effect.** Accepted for compatibility with the Radix-based component. Has no effect: the popup always flips and shifts to stay in view. |
| `children` | `ReactNode` | no |  |  |
| `className` | `string` | no |  |  |
| `container` | `HTMLElement \| null` | no |  |  |
| `forceMount` | `true` | no |  | Keeps the closed menu in the DOM, hidden. |
| `hideWhenDetached` | `boolean` | no |  | **No effect.** Accepted for compatibility with the Radix-based component. Has no effect: the popup closes when its anchor stops rendering. |
| `loop` | `boolean` | no |  | **No effect.** Accepted for compatibility with the Radix-based ContextMenu. Has no effect: arrow keys always wrap. |
| `onCloseAutoFocus` | `(event: Event) => void` | no |  | Runs when the popup closes with focus inside it. `event.preventDefault()` stops focus returning to the trigger: it stays where the handler moved it, or goes nowhere when the handler did not move it. |
| `onEscapeKeyDown` | `(event: KeyboardEvent) => void` | no |  | Runs when Escape is about to close the popup. `event.preventDefault()` keeps it open. |
| `onFocusOutside` | `(event: OutsideEvent) => void` | no |  | Runs when focus leaving is about to close the popup. `event.preventDefault()` keeps it open. |
| `onInteractOutside` | `(event: OutsideEvent) => void` | no |  | Runs for an outside press and for focus leaving. `event.preventDefault()` keeps the popup open. |
| `onPointerDownOutside` | `(event: OutsideEvent) => void` | no |  | Runs when a press outside is about to close the popup. `event.preventDefault()` keeps it open. |
| `showArrow` | `boolean` | no |  |  |
| `side` | `string` | no |  | **Deprecated.** The side field have been deprecated. See https://github.com/ClickHouse/click-ui/pull/756/files#diff-801534275d6fc19b60543371f1055838e7d60942fa4005c3ab1623293e10fb7fR24. |
| `sticky` | `'partial' \| 'always'` | no |  | **No effect.** Accepted for compatibility with the Radix-based component. Has no effect. |
| `style` | `CSSProperties` | no |  |  |
| `sub` | `true` | no |  | Renders a submenu's content. Use inside `ContextMenu.Sub`. |
| `alignOffset` | `number` | no |  | Shift along the anchor, in pixels. Shift along the trigger, in pixels. Submenus default to lining up their first item with the trigger. Inherited from the UI SDK part. |
| `sideOffset` | `number` | no |  | Gap between the anchor and the popup, in pixels. Gap between the trigger and the menu, in pixels. Inherited from the UI SDK part. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

### ContextMenu.Group

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `className` | `string` | no |  |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

### ContextMenu.Item

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | no |  |  |
| `className` | `string` | no |  |  |
| `icon` | `IconName` | no |  |  |
| `iconDir` | `'start' \| 'end'` | no |  |  |
| `style` | `CSSProperties` | no |  |  |
| `textValue` | `string` | no |  | Text that typeahead matches, when the content is not plain text. |
| `type` | `'default' \| 'danger'` | no | `'default'` |  |
| `disabled` | `boolean` | no |  | Keeps the item focusable but stops it from running, as the menu pattern asks. Sets `data-disabled` and `aria-disabled`. Inherited from the UI SDK part. |
| `value` | `string` | no |  | Passed to `onAction` when the item runs. Inherited from the UI SDK part. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

### ContextMenu.Sub

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `defaultOpen` | `boolean` | no |  | Whether the menu starts open, when uncontrolled. Inherited from the UI SDK part. |
| `onOpenChange` | `((open: boolean, details: ChangeDetails<MenuOpenChangeReason>) => void)` | no |  | Runs when the menu wants to open or close. `details.reason` says why, and `details.cancel()` stops it. Inherited from the UI SDK part. |
| `open` | `boolean` | no |  | Whether the menu is open. Pass it to control the menu. Inherited from the UI SDK part. |

### ContextMenu.SubTrigger

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | no |  |  |
| `className` | `string` | no |  |  |
| `icon` | `IconName` | no |  |  |
| `iconDir` | `'start' \| 'end'` | no |  |  |
| `style` | `CSSProperties` | no |  |  |
| `disabled` | `boolean` | no |  | Keeps the submenu trigger focusable but stops it from opening its submenu, as the menu pattern asks. Sets `data-disabled` and `aria-disabled`. Inherited from the UI SDK part. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

### ContextMenu.Trigger

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | no |  |  |
| `className` | `string` | no |  |  |
| `style` | `CSSProperties` | no |  |  |
| `disabled` | `boolean` | no |  | Stops a right-click, a long press or Shift+F10 from opening the menu here. The browser's own menu shows instead. Inherited from the UI SDK part. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

## Types

Types the props above refer to, as declared in the source:

```ts
type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type HorizontalDirection = 'start' | 'end';

type OutsideEvent = CustomEvent<{ originalEvent: Event | undefined }>;
```

## Data attributes

Set by the UI SDK parts this component renders (the slot selector is the `data-slot` UI SDK gives the part):

| UI SDK part | Slot selector | State attributes |
| --- | --- | --- |
| `MenuContextTrigger` | `[data-slot="menu-context-trigger"]` | `data-closed`, `data-disabled`, `data-open` |
| `MenuContent` | `[data-slot="menu-content"]` | `data-closed`, `data-presentation` (`popover`, `sheet`), `data-nested`, `data-open`, `data-starting-style`, `data-ending-style`, `data-side` (`top`, `right`, `bottom`, `left`), `data-align` (`start`, `center`, `end`), `data-has-icons` |
| `MenuItem` | `[data-slot="menu-item"]` | `data-disabled`, `data-highlighted`, `data-has-icon` |

## Keyboard and accessibility

Keyboard, from the tested behaviour of the UI SDK `menu` behaviour:

- ArrowDown and ArrowUp move between items, skipping separators and labels.
- ArrowDown and ArrowUp skip items the page hides.
- Disabled items are focusable.
- Focus wraps at both ends.
- Home and End move to the first and last items.
- Typing a character moves to the next item that starts with it.
- Typing several characters quickly matches the whole prefix.

Full accessibility notes and the tested behaviour list: `node_modules/@ui-sdk/react/docs/components/menu.md`.

## Common mistakes

- `avoidCollisions`, `hideWhenDetached`, `loop`, `sticky` of `ContextMenu.Content` are still accepted but have no effect; the prop table says why. Do not pass them in new code.
- `align`, `side` of `ContextMenu.Content` are deprecated.
- The parts (`ContextMenu.Content`, `ContextMenu.Group`, `ContextMenu.Item`, `ContextMenu.Sub`, `ContextMenu.SubTrigger`, `ContextMenu.Trigger`) are properties of `ContextMenu`, not separate exports, and only work inside `<ContextMenu>`.
- A submenu is `ContextMenu.Sub` with a `ContextMenu.SubTrigger` and a `<ContextMenu.Content sub>` inside it.
- For a menu that opens from a button, use `Dropdown`.
