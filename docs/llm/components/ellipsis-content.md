# EllipsisContent

> Deprecated: truncates one line of text with an ellipsis. Use `TextTruncate`.

**Deprecated.** Use `TextTruncate` instead. This component will be removed in a future version.

- Import: `import { EllipsisContent } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/EllipsisContent`
- Family: Display (Storybook `Display/EllipsisContent`)
- Source: `src/components/EllipsisContent/EllipsisContent.tsx`
- Renders these Click UI components: [Tooltip](./tooltip.md)

## Usage

```tsx
import { EllipsisContent } from '@clickhouse/click-ui';

export const Example = () => (
  <EllipsisContent>
    This is a very long line of text that should be truncated
  </EllipsisContent>
);
```

Example built from the `Playground` story args.

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `component` | `T` | no |  |  |
| `tooltipProps` | `Pick<TooltipContentProps, 'side' \| 'align' \| 'sideOffset'>` | no |  | Positions the tooltip shown when the content is truncated, e.g. `{ side: 'right' }` to keep it clear of the content above it. |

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
