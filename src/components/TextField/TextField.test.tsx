import { TextField } from '@/components/TextField';
import userEvent from '@testing-library/user-event';
import { renderCUI } from '@/utils/test-utils';
import { useState } from 'react';

const TextFieldWrapper = ({
  initialText = '',
  label,
  labelColor,
}: {
  initialText?: string;
  label: string;
  labelColor?: string;
}) => {
  const [text, setText] = useState<string>(initialText);

  console.log(text);
  return (
    <TextField
      label={label}
      labelColor={labelColor}
      onChange={setText}
      value={text}
    />
  );
};

describe('TextField', () => {
  describe('label color', () => {
    it('renders the label without an explicit color override when labelColor is not set', () => {
      const label = 'Hello there!';
      const text = 'General Kenobi';

      const { getByText } = renderCUI(
        <TextFieldWrapper
          label={label}
          initialText={text}
        />
      );

      const labelElement = getByText(label);
      expect(labelElement).toBeInTheDocument();
      // The Label's default color is set via the CSS Module rule
      // `.label { color: var(--click-field-color-label-default) }`, which
      // jsdom does not load. Visual parity is covered by the Playwright
      // suite at tests/display/label.spec.ts. The assertion below verifies
      // the InputWrapper does not inject an inline color override when no
      // labelColor prop is passed (element.style.color is the empty string
      // when no inline `color` is set).
      expect(labelElement.style.color).toBe('');
    });

    it('is the color of the passed in labelColor', () => {
      const label = 'Hello there!';

      const { getByText } = renderCUI(
        <TextFieldWrapper
          label={label}
          labelColor="#FF0000"
        />
      );

      const labelElement = getByText(label);
      expect(labelElement).toBeInTheDocument();
      expect(labelElement).toHaveStyle('color: #FF0000');
    });
  });

  describe('clear button', () => {
    it('is named "Clear" plus the field label', () => {
      const { getByRole } = renderCUI(
        <TextField
          label="Search"
          clear
          value="clickhouse"
          onChange={() => undefined}
        />
      );

      expect(getByRole('button', { name: 'Clear Search' })).toBeInTheDocument();
    });

    it('uses the text of a ReactNode label', () => {
      const { getByRole } = renderCUI(
        <TextField
          label={<span>Service name</span>}
          clear
          value="prod"
          onChange={() => undefined}
        />
      );

      expect(getByRole('button', { name: 'Clear Service name' })).toBeInTheDocument();
    });

    it('uses the field aria-label when there is no visible label', () => {
      const { getByRole } = renderCUI(
        <TextField
          aria-label="Filter tables"
          clear
          value="events"
          onChange={() => undefined}
        />
      );

      expect(getByRole('button', { name: 'Clear Filter tables' })).toBeInTheDocument();
    });

    it('falls back to "Clear input" when the field has no name', () => {
      const { getByRole } = renderCUI(
        <TextField
          clear
          value="events"
          onChange={() => undefined}
        />
      );

      expect(getByRole('button', { name: 'Clear input' })).toBeInTheDocument();
    });

    it('clears the value from the keyboard and returns focus to the field', async () => {
      const Controlled = () => {
        const [value, setValue] = useState('clickhouse');
        return (
          <TextField
            label="Search"
            clear
            value={value}
            onChange={setValue}
          />
        );
      };
      const { getByRole, queryByRole } = renderCUI(<Controlled />);
      const input = getByRole('textbox', { name: 'Search' });

      input.focus();
      await userEvent.tab();
      expect(getByRole('button', { name: 'Clear Search' })).toHaveFocus();
      await userEvent.keyboard('{Enter}');

      expect(input).toHaveValue('');
      expect(input).toHaveFocus();
      expect(queryByRole('button', { name: 'Clear Search' })).not.toBeInTheDocument();
    });

    it('clears without submitting the surrounding form', async () => {
      const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault());
      const { getByRole } = renderCUI(
        <form onSubmit={onSubmit}>
          <TextField
            label="Search"
            clear
            value="clickhouse"
            onChange={() => undefined}
          />
        </form>
      );

      await userEvent.click(getByRole('button', { name: /clear/i }));
      expect(onSubmit).not.toHaveBeenCalled();
    });

    it('is disabled when the field is disabled', () => {
      const { getByRole } = renderCUI(
        <TextField
          label="Search"
          clear
          disabled
          value="clickhouse"
          onChange={() => undefined}
        />
      );

      expect(getByRole('button', { name: /clear/i })).toBeDisabled();
    });
  });

  it('names the loading indicator "Loading"', () => {
    const { getByRole } = renderCUI(
      <TextField
        label="Search"
        loading
        onChange={() => undefined}
      />
    );

    expect(getByRole('img', { name: 'Loading' })).toBeInTheDocument();
  });
});
