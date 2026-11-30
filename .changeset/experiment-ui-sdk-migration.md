---
'@clickhouse/click-ui': minor
---

**Breaking:** Click UI is now built on UI SDK (`@ui-sdk/react`) instead of Radix UI, and requires React 19.

What changed:

- React 18 is no longer supported. `react` and `react-dom` must be `^19.0.0`, and TypeScript projects need `@types/react` 19.2.10 or newer and `moduleResolution` set to `bundler` or `node16`.
- State attributes changed. `data-state="open|closed|checked|unchecked|active"` is replaced by `data-open`, `data-closed`, `data-checked`, `data-unchecked` and `data-selected`.
- Popups (Tooltip, Popover, Dropdown, ContextMenu, HoverCard, Dialog, Select, AutoComplete, DatePicker) use the browser's top layer. Tooltip content renders in `document.body`; other popups render next to their trigger unless you pass `container` or use `PortalProvider`.
- A tooltip's content stays in the page while closed, hidden, so `getByText` in tests can match it. Assert visibility instead of presence.
- `Icon` is decorative by default (`aria-hidden`, no role). Pass `aria-label` to give it a name. Icon-only buttons now have real names such as "Close", "Previous page" and "Edit row" instead of icon token names.
- Change callbacks receive a second `details` argument. `onInteractOutside` and `onPointerDownOutside` fire when the press is released.
- No longer have an effect: `avoidCollisions`, `sticky`, `hideWhenDetached`, `collisionBoundary`, `loop` on menu content, `disableHoverableContent`, `skipDelayDuration`, toast `swipeDirection`/`swipeThreshold`, `DatePicker` `responsivePositioning={false}`, and `RadioGroup.Item` `required`. `asChild` is removed from popup content parts.
- `ContextMenuProps`, `PopoverProps`, `HoverCardProps`, `RadixDialogProps` and `RadixDialogTriggerProps` now refer to Click UI's own types.
- Tests that render popups in jsdom need stubs for `showPopover`, `hidePopover`, `getAnimations` and `CSS.supports`.

Added: agent docs ship in the package (`docs/llm/llms.txt` and a page per component), and `@clickhouse/click-ui/agent` re-exports UI SDK's agent bridge.

Visual: the HoverCard arrow is 20px wide (was 15px); disabled tabs and accordion headers now look disabled; otherwise unchanged by design, but visual snapshots have not been re-run.

Migration: upgrade to React 19, replace `[data-state='open']` with `[data-open]` (and the equivalents above) in your CSS and tests, add `aria-label` to any `Icon` that conveys meaning, and if you declare cascade layers use `@layer ui-sdk, clickui, app;`.
