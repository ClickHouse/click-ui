# FileUpload

> A drop zone for one file, with progress, success and failure states.

- Import: `import { FileUpload } from '@clickhouse/click-ui';`
- Per-component entry: `@clickhouse/click-ui/FileUpload`
- Family: Forms (Storybook `Forms/FileUpload`)
- Source: `src/components/FileUpload/FileUpload.tsx`
- Renders these Click UI components: [Button](./button.md), [IconButton](./icon-button.md), [ProgressBar](./progress-bar.md), [Text](./text.md), [Title](./title.md)

## Usage

```tsx
import { FileUpload } from '@clickhouse/click-ui';

export const Example = () => (
  <FileUpload
    title="Upload a CSV file"
    supportedFileTypes={['.csv']}
    onFileSelect={file => console.log('selected', file.name)}
  />
);
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `title` | `string` | yes |  | Text shown in the upload area. |
| `failureMessage` | `string` | no | `'Upload failed'` |  |
| `onFileClose` | `() => void` | no |  |  |
| `onFileFailure` | `() => void` | no |  |  |
| `onFileSelect` | `(file: File) => void` | no |  |  |
| `onRetry` | `() => void` | no |  |  |
| `progress` | `number` | no | `0` |  |
| `showProgress` | `boolean` | no | `false` |  |
| `showSuccess` | `boolean` | no | `false` |  |
| `size` | `'sm' \| 'md'` | no | `'sm'` |  |
| `supportedFileTypes` | `readonly string[]` | no | `['.txt', '.sql']` |  |

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath and no keyboard behaviour of its own.

## Common mistakes

- The component does not upload anything. Upload the `File` from `onFileSelect` yourself and drive `showProgress`, `progress` and `showSuccess`.
