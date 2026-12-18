import { CodeBlock } from '@/components/CodeBlock/CodeBlock';
import { renderCUI } from '@/utils/test-utils';

const code = 'SELECT 1\n\nFROM t';

const linesOf = (container: HTMLElement) =>
  Array.from(container.querySelectorAll('code > span'));

describe('CodeBlock', () => {
  it('does not end wrapped, numbered lines with a newline', () => {
    const { container } = renderCUI(
      <CodeBlock
        language="sql"
        showLineNumbers
        wrapLines
      >
        {code}
      </CodeBlock>
    );
    const lines = linesOf(container);

    // Each line is already its own row, so a trailing "\n" doubled the line breaks on paste.
    expect(lines).toHaveLength(3);
    lines.forEach(line => expect(line.textContent).not.toMatch(/\n$/));
    expect(lines.map(line => line.lastElementChild?.textContent)).toEqual([
      'SELECT 1',
      '',
      'FROM t',
    ]);
  });

  it('keeps the newlines when lines are not wrapped', () => {
    const { container } = renderCUI(
      <CodeBlock
        language="sql"
        showLineNumbers
      >
        {code}
      </CodeBlock>
    );

    expect(container.querySelector('code')?.textContent).toBe('1SELECT 1\n2\n3FROM t');
  });
});
