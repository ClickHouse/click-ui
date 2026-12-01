import { CodeBlock } from '@/components/CodeBlock';
import { renderCUI } from '@/utils/test-utils';
import userEvent from '@testing-library/user-event';

describe('CodeBlock', () => {
  it('names the copy button by what it does, not by its icon', () => {
    const { getByRole, queryByRole } = renderCUI(
      <CodeBlock language="sql">SELECT 1</CodeBlock>
    );

    expect(getByRole('button', { name: 'Copy code' })).toBeInTheDocument();
    expect(queryByRole('button', { name: 'copy' })).not.toBeInTheDocument();
  });

  it('names the wrap button and exposes its state with aria-pressed', async () => {
    const { getByRole } = renderCUI(
      <CodeBlock
        language="sql"
        showWrapButton
      >
        SELECT 1
      </CodeBlock>
    );
    const wrapButton = getByRole('button', { name: 'Wrap lines' });

    expect(wrapButton).toHaveAttribute('aria-pressed', 'false');
    wrapButton.focus();
    await userEvent.keyboard('{Enter}');
    expect(wrapButton).toHaveAttribute('aria-pressed', 'true');
  });

  it('keeps the button icons decorative', () => {
    const { queryByRole } = renderCUI(
      <CodeBlock
        language="sql"
        showWrapButton
      >
        SELECT 1
      </CodeBlock>
    );

    expect(queryByRole('img')).not.toBeInTheDocument();
  });
});
