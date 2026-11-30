# TextTruncate

> Truncates one line of text at the end or in the middle and shows the full text in a tooltip.

- Import: `import { TextTruncate } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/TextTruncate`
- Family: Display (Storybook `Display/TextTruncate`)
- Source: `src/components/TextTruncate/TextTruncate.tsx`
- Renders these Click UI components: [Tooltip](./tooltip.md)

## Usage

```tsx
import { TextTruncate } from '@clickhouse/click-ui';

export const Example = () => (
  <TextTruncate
    maxWidth="200px"
    ellipsisPosition="middle"
  >
    default.events_local_replicated_2026_01
  </TextTruncate>
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `ReactNode` | yes |  | The content to truncate. The text to truncate. |
| `className` | `string` | no |  |  |
| `component` | `T` | no | `span` | Element or component to render as, shown as a block. Defaults to `span`; a component must forward `ref` and spread props. |
| `ellipsisPosition` | `'end' \| 'middle'` | no | `end` | `middle` keeps the end of the text visible and needs a string child. Defaults to `end`. |
| `maxWidth` | `string` | no |  | Caps the width with any CSS length, e.g. `'160px'` or `'20ch'`. |
| `showTooltip` | `boolean` | no | `true` | Shows the full text in a tooltip and adds a tab stop while truncated; `false` skips both, e.g. in large lists or grid cells. Defaults to `true`. |
| `tooltipContent` | `ReactNode` | no | `children` | Tooltip content. Defaults to `children`; pass plain text when `children` holds links or buttons, or put `TextTruncate` inside the link or button when it is the whole text. |
| `tooltipProps` | `Pick<TooltipContentProps, 'side' \| 'align' \| 'sideOffset'>` | no |  | Positions the tooltip, e.g. `{ side: 'right' }`. |
| `trailingChars` | `number` | no | `8` | Characters kept after the ellipsis; the text is not split when they would outnumber the rest. Defaults to `8`. |

## Types

Types the props above refer to, as declared in the source:

```ts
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

type TooltipSide = 'top' | 'right' | 'bottom' | 'left';
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath and no keyboard behaviour of its own.

## Common mistakes

- It only truncates when its width is limited, by `maxWidth` or by its parent.
