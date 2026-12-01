# CodeBlock

> Syntax-highlighted code with a copy button and optional line numbers.

- Import: `import { CodeBlock } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/CodeBlock`
- Family: CodeBlocks (Storybook `CodeBlocks/CodeBlock`)
- Source: `src/components/CodeBlock/CodeBlock.tsx`
- Renders these Click UI components: [IconButton](./icon-button.md)

## Usage

```tsx
import { CodeBlock } from '@clickhouse/click-ui';

export const Example = () => (
  <CodeBlock
    language="sql"
    showLineNumbers
  >
    {'SELECT count() FROM system.tables'}
  </CodeBlock>
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `children` | `string` | yes |  |  |
| `ariaLabel` | `string` | no |  | Accessible name for the scrollable code region. The region is a keyboard tab stop (so overflowing code can be scrolled), and a tab stop must be announced. Defaults to the `language` plus "code block", or "Code block" when no language is set. Override to localise it or to say which code this is when a page has several blocks. |
| `language` | `string` | no |  | Highlight.js language registered by CodeBlock. Supported values: `sql`, `bash`, `json`, `tsx`, `plaintext`, `diff`. Unknown names fall back to unhighlighted text. |
| `onCopy` | `(value: string) => void \| Promise<void>` | no |  |  |
| `onCopyError` | `(error: string) => void \| Promise<void>` | no |  |  |
| `showLineNumbers` | `boolean` | no |  |  |
| `showWrapButton` | `boolean` | no | `false` |  |
| `theme` | `'light' \| 'dark'` | no |  |  |
| `wrapLines` | `boolean` | no | `false` |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type CodeThemeType = 'light' | 'dark';
```

## Data attributes

Click UI's own styles select on these attributes (`src/components/CodeBlock/CodeBlock.module.css`), so they are present on the rendered elements:

- `data-cui-theme` (`dark`, `light`)

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLDivElement`).

## Common mistakes

- Children must be one string. Pass the code as `{'...'}` or a template literal, not as JSX elements.
- For code inside a sentence use `InlineCodeBlock`.
