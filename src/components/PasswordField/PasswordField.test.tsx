import { PasswordField } from '@/components/PasswordField';
import userEvent from '@testing-library/user-event';
import { renderCUI } from '@/utils/test-utils';

describe('PasswordField', () => {
  it('names the toggle "Show password", then "Hide password", and keeps focus on it', async () => {
    const { getByRole, getByLabelText } = renderCUI(
      <PasswordField
        label="Password"
        value="secret"
        onChange={() => undefined}
      />
    );
    const input = getByLabelText('Password');

    input.focus();
    await userEvent.tab();
    expect(getByRole('button', { name: 'Show password' })).toHaveFocus();
    expect(input).toHaveAttribute('type', 'password');
    await userEvent.keyboard('{Enter}');

    expect(input).toHaveAttribute('type', 'text');
    expect(getByRole('button', { name: 'Hide password' })).toHaveFocus();
  });

  it('toggles without submitting the surrounding form', async () => {
    const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault());
    const { getByRole } = renderCUI(
      <form onSubmit={onSubmit}>
        <PasswordField
          label="Password"
          value="secret"
          onChange={() => undefined}
        />
      </form>
    );

    await userEvent.click(getByRole('button'));
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('disables the toggle when the field is disabled', () => {
    const { getByRole } = renderCUI(
      <PasswordField
        label="Password"
        disabled
        value="secret"
        onChange={() => undefined}
      />
    );

    expect(getByRole('button')).toBeDisabled();
  });
});
