# Dropdown

> A menu of actions that opens from a trigger, with groups and submenus.

- Import: `import { Dropdown } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/Dropdown`
- Family: Display (Storybook `Display/Dropdown`)
- Source: `src/components/Dropdown/Dropdown.tsx`
- Built on UI SDK 0.1.0-beta.20: `@ui-sdk/react/menu`

## Usage

```tsx
import { Button, Dropdown } from '@clickhouse/click-ui';

export const Example = () => (
  <Dropdown>
    <Dropdown.Trigger>
      <Button
        type="secondary"
        label="Actions"
        iconRight="chevron-down"
      />
    </Dropdown.Trigger>
    <Dropdown.Content>
      <Dropdown.Item
        icon="pencil"
        onClick={() => console.log('rename')}
      >
        Rename
      </Dropdown.Item>
      <Dropdown.Item
        type="danger"
        onClick={() => console.log('delete')}
      >
        Delete
      </Dropdown.Item>
    </Dropdown.Content>
  </Dropdown>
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

Render the parts inside `<Dropdown>`.

### Dropdown.Content

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `avoidCollisions` | `boolean` | no |  | **No effect.** Accepted for compatibility with the Radix-based component. Has no effect: the popup always flips and shifts to stay in view. |
| `children` | `ReactNode` | no |  |  |
| `className` | `string` | no |  |  |
| `container` | `HTMLElement \| null` | no |  |  |
| `forceMount` | `true` | no |  | Keeps the closed menu in the DOM, hidden. |
| `hideWhenDetached` | `boolean` | no |  | **No effect.** Accepted for compatibility with the Radix-based component. Has no effect: the popup closes when its anchor stops rendering. |
| `loop` | `boolean` | no |  | **No effect.** Accepted for compatibility with the Radix-based Dropdown. Has no effect: arrow keys always wrap. |
| `onCloseAutoFocus` | `(event: Event) => void` | no |  | Runs when the popup closes with focus inside it. `event.preventDefault()` stops focus returning to the trigger: it stays where the handler moved it, or goes nowhere when the handler did not move it. |
| `onEscapeKeyDown` | `(event: KeyboardEvent) => void` | no |  | Runs when Escape is about to close the popup. `event.preventDefault()` keeps it open. |
| `onFocusOutside` | `(event: OutsideEvent) => void` | no |  | Runs when focus leaving is about to close the popup. `event.preventDefault()` keeps it open. |
| `onInteractOutside` | `(event: OutsideEvent) => void` | no |  | Runs for an outside press and for focus leaving. `event.preventDefault()` keeps the popup open. |
| `onPointerDownOutside` | `(event: OutsideEvent) => void` | no |  | Runs when a press outside is about to close the popup. `event.preventDefault()` keeps it open. |
| `responsivePositioning` | `boolean` | no | `true` | Keeps the menu `8px` from the window's edges. Defaults to `true`. |
| `showArrow` | `boolean` | no |  |  |
| `sticky` | `'partial' \| 'always'` | no |  | **No effect.** Accepted for compatibility with the Radix-based component. Has no effect. |
| `style` | `CSSProperties` | no |  |  |
| `sub` | `true` | no |  | Renders a submenu's content. Use inside `Dropdown.Sub`. |
| `align` | `'start' \| 'center' \| 'end'` | no |  | How the popup lines up with the anchor along that side. `start` and `end` follow the reading direction. How the menu lines up with the trigger along that side. Inherited from the UI SDK part. |
| `alignOffset` | `number` | no |  | Shift along the anchor, in pixels. Shift along the trigger, in pixels. Submenus default to lining up their first item with the trigger. Inherited from the UI SDK part. |
| `side` | `'top' \| 'bottom' \| 'left' \| 'right' \| 'start' \| 'end'` | no |  | Which side of the anchor the popup opens on. Flips to the other side when there isn't room. Which side of the trigger the menu opens on. Submenus open to the side, mirrored in right-to-left layouts. Inherited from the UI SDK part. |
| `sideOffset` | `number` | no |  | Gap between the anchor and the popup, in pixels. Gap between the trigger and the menu, in pixels. Inherited from the UI SDK part. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

### Dropdown.Group

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `className` | `string` | no |  |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

### Dropdown.Item

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `asChild` | `boolean` | no |  | Renders the single child element (for example an `<a>`) as the menu item, with the icon and label inside it. |
| `children` | `ReactNode \| ReactElement<unknown, string \| JSXElementConstructor<any>>` | no |  |  |
| `className` | `string` | no |  |  |
| `icon` | `IconName` | no |  | Icon to display in the menu item. |
| `iconDir` | `'start' \| 'end'` | no |  | The direction of the icon relative to the label. |
| `style` | `CSSProperties` | no |  |  |
| `textValue` | `string` | no |  | Text that typeahead matches, when the content is not plain text. |
| `tooltipProps` | `IconWrapperProps['tooltipProps']` | no | `side: 'right'` | Positions the tooltip shown when the label is truncated. Defaults to `side: 'right'` so the tooltip does not cover the items above it. |
| `type` | `'default' \| 'danger'` | no | `'default'` | The type of the menu item. |
| `disabled` | `boolean` | no |  | Keeps the item focusable but stops it from running, as the menu pattern asks. Sets `data-disabled` and `aria-disabled`. Inherited from the UI SDK part. |
| `value` | `string` | no |  | Passed to `onAction` when the item runs. Inherited from the UI SDK part. |

Also accepts the native attributes of `HTMLElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLElement`.

### Dropdown.Sub

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `defaultOpen` | `boolean` | no |  | Whether the menu starts open, when uncontrolled. Inherited from the UI SDK part. |
| `onOpenChange` | `((open: boolean, details: ChangeDetails<MenuOpenChangeReason>) => void)` | no |  | Runs when the menu wants to open or close. `details.reason` says why, and `details.cancel()` stops it. Inherited from the UI SDK part. |
| `open` | `boolean` | no |  | Whether the menu is open. Pass it to control the menu. Inherited from the UI SDK part. |

### Dropdown.Trigger

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `asChild` | `boolean` | no |  | `false` renders a `button` around the wrapper element instead of making the wrapper the trigger. Only in some prop combinations. |
| `children` | `ReactNode` | no |  |  |
| `className` | `string` | no |  |  |
| `icon` | `IconName` | no |  | Only in some prop combinations. |
| `iconDir` | `'start' \| 'end'` | no |  | Only in some prop combinations. |
| `style` | `CSSProperties` | no |  |  |
| `sub` | `true` | no |  |  |
| `tooltipProps` | `IconWrapperProps['tooltipProps']` | no | `side: 'right'` | Positions the tooltip shown when the label is truncated. Defaults to `side: 'right'` so the tooltip does not cover the items above it. Only in some prop combinations. |
| `disabled` | `boolean` | no |  | Keeps the submenu trigger focusable but stops it from opening its submenu, as the menu pattern asks. Sets `data-disabled` and `aria-disabled`. Stops the trigger from opening the menu. A native button can't be focused or pressed, unless `focusableWhenDisabled` is set. Inherited from the UI SDK part. |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers). `ref` points at `HTMLDivElement`.

## Types

Types the props above refer to, as declared in the source:

```ts
type IconName = /* 178 string literals, such as 'activity', 'alarm', 'arrow-directions' */;

type HorizontalDirection = 'start' | 'end';

interface IconWrapperProps extends HTMLAttributes<HTMLDivElement> {
  icon?: ImageName;
  iconDir?: HorizontalDirection;
  size?: AssetSize;
  width?: number | string;
  height?: number | string;
  children: ReactNode;
  ellipsisContent?: boolean;
  /** Positions the truncation tooltip. Ignored when `ellipsisContent` is `false`. */
  tooltipProps?: EllipsisContentProps['tooltipProps'];
  gap?: GapOptions;
}

type ImageName = /* 302 string literals, such as 'activity', 'airbyte', 'alarm' */;

type LogoName = /* 79 string literals, such as 'airbyte', 'alloydb', 'apache-iceberg' */;

type FlagName = /* 41 string literals, such as 'australia', 'austria', 'bahrain' */;

type PaymentName = 'amex' | 'mastercard' | 'paypal' | 'visa';

type AssetSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

interface EllipsisContentProps<T extends ElementType = 'div'> {
  component?: T;
  /**
   * Positions the tooltip shown when the content is truncated, e.g.
   * `{ side: 'right' }` to keep it clear of the content above it.
   */
  tooltipProps?: Pick<TooltipContentProps, 'side' | 'align' | 'sideOffset'>;
}

interface TooltipContentProps extends Omit<
  ComponentProps<typeof SdkTooltipContent>,
  'container' | 'children' | 'collisionPadding'
> {
  children?: ReactNode;
  showArrow?: boolean;
  maxWidth?: string;
  /** Element the tooltip renders into. Defaults to the `PortalProvider` container, then `document.body`. */
  container?: HTMLElement | null;
  /**
   * Distance in pixels kept from the viewport edges. The per-side object form
   * is deprecated: its largest value applies to every side.
   */
  collisionPadding?: number | Partial<Record<TooltipSide, number>>;
  /** @deprecated Accepted for compatibility with the Radix-based Tooltip. Has no effect: the tooltip always avoids collisions. */
  avoidCollisions?: boolean;
  /** @deprecated Accepted for compatibility with the Radix-based Tooltip. Has no effect: the viewport is the boundary. */
  collisionBoundary?: Element | null | Array<Element | null>;
  /** @deprecated Accepted for compatibility with the Radix-based Tooltip. Has no effect. */
  sticky?: 'partial' | 'always';
  /** @deprecated Accepted for compatibility with the Radix-based Tooltip. Has no effect: the tooltip closes when its trigger is hidden. */
  hideWhenDetached?: boolean;
  /** @deprecated Accepted for compatibility with the Radix-based Tooltip. Has no effect: the content stays mounted while closed. */
  forceMount?: true;
  // … truncated; see src/components/Tooltip/Tooltip.types.ts

type GapOptions = 'none' | 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

type OutsideEvent = CustomEvent<{ originalEvent: Event | undefined }>;
```

## Data attributes

Click UI's own styles select on these attributes (`src/components/Dropdown/Dropdown.module.css`), so they are present on the rendered elements:

- `data-disabled`

Set by the UI SDK parts this component renders (the slot selector is the `data-slot` UI SDK gives the part):

| UI SDK part | Slot selector | State attributes |
| --- | --- | --- |
| `MenuTrigger` | `[data-slot="menu-trigger"]` | `data-closed`, `data-open` |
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

- `Dropdown.Trigger` renders a wrapper around your own control; put one focusable control (a `Button`, an `IconButton`) inside it.

## Common mistakes

- `avoidCollisions`, `hideWhenDetached`, `loop`, `sticky` of `Dropdown.Content` are still accepted but have no effect; the prop table says why. Do not pass them in new code.
- The parts (`Dropdown.Content`, `Dropdown.Group`, `Dropdown.Item`, `Dropdown.Sub`, `Dropdown.Trigger`) are properties of `Dropdown`, not separate exports, and only work inside `<Dropdown>`.
- A submenu is `Dropdown.Sub` with `<Dropdown.Trigger sub>` and `<Dropdown.Content sub>` inside it.
- It is a menu of actions, not a form field. To pick a value use `Select`.
- To render an item as a link, use `<Dropdown.Item asChild><a href="…">…</a></Dropdown.Item>`.
