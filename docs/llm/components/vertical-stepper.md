# VerticalStepper

> A vertical list of numbered or bulleted steps with a status each.

- Import: `import { VerticalStepper } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/VerticalStepper`
- Family: Display (Storybook `Display/VerticalStepper`)
- Source: `src/components/VerticalStepper/VerticalStepper.tsx`

## Usage

```tsx
import { Text, VerticalStepper } from '@clickhouse/click-ui';

export const Example = () => (
  <VerticalStepper type="numbered">
    <VerticalStepper.Step
      label="Create a service"
      status="complete"
    >
      <Text>Done.</Text>
    </VerticalStepper.Step>
    <VerticalStepper.Step
      label="Load data"
      status="active"
      collapsed={false}
    >
      <Text>Upload a file or connect a source.</Text>
    </VerticalStepper.Step>
    <VerticalStepper.Step label="Run a query" />
  </VerticalStepper>
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `type` | `'numbered' \| 'bulleted'` | no | `'numbered'` |  |

Also accepts the native attributes of `HTMLDivElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Parts

Render the parts inside `<VerticalStepper>`.

### VerticalStepper.Step

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `collapsed` | `boolean` | no | `true` |  |
| `disabled` | `boolean` | no |  |  |
| `label` | `ReactNode` | no |  |  |
| `status` | `'active' \| 'complete' \| 'incomplete'` | no | `'incomplete'` |  |

Also accepts the native attributes of `HTMLButtonElement` (`className`, `id`, `style`, `aria-*`, `data-*`, event handlers).

## Types

Types the props above refer to, as declared in the source:

```ts
type StepperType = 'numbered' | 'bulleted';

type StepStatus = 'active' | 'complete' | 'incomplete';
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath. Keyboard behaviour is that of the native element (`HTMLDivElement`).

## Common mistakes

- The parts (`VerticalStepper.Step`) are properties of `VerticalStepper`, not separate exports, and only work inside `<VerticalStepper>`.
- The stepper keeps no state. Set `status` (`incomplete`, `active`, `complete`) and `collapsed` on each step yourself; a step is collapsed by default.
