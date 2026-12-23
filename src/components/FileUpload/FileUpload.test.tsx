import userEvent from '@testing-library/user-event';
import { FileMultiUpload, FileUpload } from '@/components/FileUpload';
import { renderCUI } from '@/utils/test-utils';

const getFileInput = (container: HTMLElement): HTMLInputElement => {
  const input = container.querySelector<HTMLInputElement>('input[type="file"]');
  if (!input) {
    throw new Error('File input not found');
  }
  return input;
};

describe('FileUpload', () => {
  it('accepts readonly supportedFileTypes', () => {
    const supportedFileTypes = ['.csv', '.json'] as const;
    const { getByText } = renderCUI(
      <FileUpload
        title="Upload a file"
        supportedFileTypes={supportedFileTypes}
      />
    );

    expect(getByText('Files supported: .csv, .json')).toBeInTheDocument();
  });

  it('accepts the same file again after it is removed', async () => {
    const user = userEvent.setup();
    const onFileSelect = vi.fn();
    const { container, getByRole, getByText } = renderCUI(
      <FileUpload
        title="Upload a file"
        supportedFileTypes={['.csv']}
        showSuccess
        onFileSelect={onFileSelect}
      />
    );
    const file = new File(['a,b'], 'data.csv');

    await user.upload(getFileInput(container), file);
    await user.click(getByRole('button'));
    expect(getByText('Upload a file')).toBeInTheDocument();
    await user.upload(getFileInput(container), file);

    expect(onFileSelect).toHaveBeenCalledTimes(2);
    expect(onFileSelect).toHaveBeenLastCalledWith(file);
  });

  it('rejects the same unsupported file each time it is chosen', async () => {
    // File dialogs let the user pick a type outside `accept`.
    const user = userEvent.setup({ applyAccept: false });
    const onFileFailure = vi.fn();
    const { container } = renderCUI(
      <FileUpload
        title="Upload a file"
        supportedFileTypes={['.csv']}
        onFileFailure={onFileFailure}
      />
    );
    const file = new File(['x'], 'image.png');

    await user.upload(getFileInput(container), file);
    await user.upload(getFileInput(container), file);

    expect(onFileFailure).toHaveBeenCalledTimes(2);
  });
});

describe('FileMultiUpload', () => {
  it('accepts readonly supportedFileTypes and files', () => {
    const supportedFileTypes = ['.csv'] as const;
    const files = [
      { id: '1', name: 'data.csv', size: 1024, status: 'success', progress: 100 },
    ] as const;
    const { getByText } = renderCUI(
      <FileMultiUpload
        title="Upload files"
        supportedFileTypes={supportedFileTypes}
        files={files}
      />
    );

    expect(getByText('Files supported: .csv')).toBeInTheDocument();
    expect(getByText('data.csv')).toBeInTheDocument();
  });

  it('reports the same file each time it is chosen', async () => {
    const user = userEvent.setup();
    const onFileSelect = vi.fn();
    const { container } = renderCUI(
      <FileMultiUpload
        title="Upload files"
        supportedFileTypes={['.csv']}
        files={[]}
        onFileSelect={onFileSelect}
      />
    );
    const file = new File(['a,b'], 'data.csv');

    await user.upload(getFileInput(container), file);
    await user.upload(getFileInput(container), file);

    expect(onFileSelect).toHaveBeenCalledTimes(2);
    expect(onFileSelect).toHaveBeenLastCalledWith(file);
  });
});
