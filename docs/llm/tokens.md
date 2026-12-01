# Design tokens

> Click UI design tokens are CSS custom properties named `--click-*`. Use them for every color, space, radius, font and shadow in custom CSS.

- 1062 tokens per theme. The light and dark themes define the same names with different values.
- `ClickUIProvider` loads both themes; nothing has to be imported. The active theme is the `data-cui-theme` attribute on `<html>` (`light` or `dark`).
- Full list with values, in an installed package: `node_modules/@clickhouse/click-ui/dist/esm/theme/styles/tokens-light.css` and `tokens-dark.css` next to it. Search that file for the name you need; do not guess names.
- In this repository: `src/theme/styles/tokens-light.css` (generated from the Figma export, never edited by hand).
- Names follow `--click-<component>-<part…>-<property>-<state>`, for example `--click-button-basic-color-primary-background-hover`.

## Usage

```css
.panel {
  color: var(--click-global-color-text-default);
  background: var(--click-global-color-background-default);
  border: 1px solid var(--click-global-color-stroke-default);
}
```

## Global tokens

Page-level colors that are not tied to one component:

- `--click-global-color-stroke-default`
- `--click-global-color-stroke-muted`
- `--click-global-color-stroke-intense`
- `--click-global-color-accent-default`
- `--click-global-color-background-default`
- `--click-global-color-background-muted`
- `--click-global-color-text-default`
- `--click-global-color-text-muted`
- `--click-global-color-text-disabled`
- `--click-global-color-text-link-default`
- `--click-global-color-text-link-hover`
- `--click-global-color-text-danger`
- `--click-global-color-text-warning`
- `--click-global-color-title-default`
- `--click-global-color-title-muted`
- `--click-global-color-outline-default`
- `--click-global-color-shadow-default`

## Token groups

The third segment of the name is the group. Count of tokens per group:

| Prefix | Tokens |
| --- | --- |
| `--click-accordion-*` | 30 |
| `--click-alert-*` | 30 |
| `--click-avatar-*` | 16 |
| `--click-badge-*` | 56 |
| `--click-button-*` | 168 |
| `--click-card-*` | 132 |
| `--click-chart-*` | 24 |
| `--click-checkbox-*` | 116 |
| `--click-codeblock-*` | 7 |
| `--click-container-*` | 16 |
| `--click-dialog-*` | 12 |
| `--click-docs-*` | 10 |
| `--click-feedback-*` | 11 |
| `--click-field-*` | 48 |
| `--click-flyout-*` | 34 |
| `--click-global-*` | 17 |
| `--click-grid-*` | 20 |
| `--click-icon-*` | 24 |
| `--click-image-*` | 13 |
| `--click-link-*` | 6 |
| `--click-panel-*` | 28 |
| `--click-popover-*` | 9 |
| `--click-radio-*` | 17 |
| `--click-separator-*` | 16 |
| `--click-sidebar-*` | 44 |
| `--click-spacer-*` | 8 |
| `--click-stepper-*` | 59 |
| `--click-storybook-*` | 1 |
| `--click-switch-*` | 17 |
| `--click-table-*` | 33 |
| `--click-tabs-*` | 16 |
| `--click-toast-*` | 18 |
| `--click-tooltip-*` | 6 |
