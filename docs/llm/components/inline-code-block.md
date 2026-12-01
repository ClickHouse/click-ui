# InlineCodeBlock

> Code formatting for a few words inside a sentence.

- Import: `import { InlineCodeBlock } from '@clickhouse/click-ui';`
- Family: CodeBlocks (Storybook `CodeBlocks/Inline`)
- Source: `src/components/CodeBlock/InlineCodeBlock.tsx`

## Usage

```tsx
import { InlineCodeBlock } from '@clickhouse/click-ui';

export const Example = () => <InlineCodeBlock>Text Content</InlineCodeBlock>;
```

Example built from the `Playground` story args.

## Props

No props declared by Click UI.

Also accepts the native attributes of `HTMLSpanElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLSpanElement`).
