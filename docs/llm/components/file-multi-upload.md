# FileMultiUpload

> A drop zone for several files that lists each file with its upload progress.

- Import: `import { FileMultiUpload } from '@clickhouse/click-ui';`
- Family: Forms (Storybook `Forms/FileMultiUpload`)
- Source: `src/components/FileUpload/FileMultiUpload.tsx`
- Renders these Click UI components: [Button](./button.md), [IconButton](./icon-button.md), [ProgressBar](./progress-bar.md), [Text](./text.md), [Title](./title.md)

## Usage

```tsx
import { FileMultiUpload } from '@clickhouse/click-ui';
import { useState } from 'react';

type UploadFile = React.ComponentProps<typeof FileMultiUpload>['files'][number];

export const Example = () => {
  const [files, setFiles] = useState<UploadFile[]>([]);
  return (
    <FileMultiUpload
      title="Upload files"
      supportedFileTypes={['.csv', '.json']}
      files={files}
      onFileSelect={file => console.log('selected', file.name)}
      onFileRemove={id => setFiles(current => current.filter(file => file.id !== id))}
    />
  );
};
```

## Props

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `files` | `readonly FileUploadItem[]` | yes |  |  |
| `title` | `string` | yes |  |  |
| `onFileFailure` | `() => void` | no |  |  |
| `onFileRemove` | `(fileId: string) => void` | no |  |  |
| `onFileRetry` | `(fileId: string) => void` | no |  |  |
| `onFileSelect` | `(file: File) => void` | no |  |  |
| `supportedFileTypes` | `readonly string[]` | no | `['.txt', '.sql']` |  |

## Types

Types the props above refer to, as declared in the source:

```ts
interface FileUploadItem {
  id: string;
  name: string;
  size: number;
  status: 'uploading' | 'success' | 'error';
  progress: number;
  errorMessage?: string;
}
```

## Data attributes

No state data attributes.

## Keyboard and accessibility

No UI SDK behaviour underneath and no keyboard behaviour of its own.

## Common mistakes

- The component does not upload anything. `onFileSelect(file)` gives you the `File`; you upload it and keep the `files` list (id, name, size, status, progress) up to date.
