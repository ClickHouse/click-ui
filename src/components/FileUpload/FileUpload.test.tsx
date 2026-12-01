import { FileMultiUpload, FileUpload } from '@/components/FileUpload';
import userEvent from '@testing-library/user-event';
import { renderCUI } from '@/utils/test-utils';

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

  it('names the retry and remove buttons after the file they act on', async () => {
    const onFileRetry = vi.fn();
    const onFileRemove = vi.fn();
    const { getByRole, queryByRole } = renderCUI(
      <FileMultiUpload
        title="Upload files"
        supportedFileTypes={['.csv']}
        files={[{ id: '7', name: 'data.csv', size: 1024, status: 'error', progress: 0 }]}
        onFileRetry={onFileRetry}
        onFileRemove={onFileRemove}
      />
    );

    await userEvent.click(getByRole('button', { name: 'Retry upload of data.csv' }));
    expect(onFileRetry).toHaveBeenCalledWith('7');

    getByRole('button', { name: 'Remove data.csv' }).focus();
    await userEvent.keyboard('{Enter}');
    expect(onFileRemove).toHaveBeenCalledWith('7');

    expect(queryByRole('button', { name: 'cross' })).not.toBeInTheDocument();
    expect(queryByRole('button', { name: 'refresh' })).not.toBeInTheDocument();
  });
});
