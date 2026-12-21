---
'@clickhouse/click-ui': patch
---

Bump the `@radix-ui/react-*` runtime dependencies. A disabled `RadioGroup` now sets `aria-disabled="true"` on its `radiogroup` element. An `id` passed to `Dialog.Content` is now also the value of the trigger's `aria-controls`. `Escape` no longer closes a popover, dialog or menu while an IME composition is active.

Visual: unchanged.

If your app also installs `@radix-ui/react-*` packages directly, update them to the versions in click-ui's `package.json` dependencies so nested dialogs and menus share one focus trap.
