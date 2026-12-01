import { IconButton, IconButtonProps } from '@/components/IconButton';
import { fireEvent } from '@testing-library/react';
import { renderCUI } from '@/utils/test-utils';

describe('Button', () => {
  const renderButton = (props: IconButtonProps) => renderCUI(<IconButton {...props} />);

  it('should render the button', () => {
    const { getAllByRole } = renderButton({ icon: 'user' });
    expect(getAllByRole('button').length).toEqual(1);
  });

  it('should apply a consumer-supplied role', () => {
    const { getByRole } = renderButton({ icon: 'user', role: 'menuitem' });
    expect(getByRole('menuitem')).toBeInTheDocument();
  });

  it('should execute action on click', () => {
    let counter = 0;
    const handleClick = () => (counter = 1);
    const { getByRole } = renderButton({
      onClick: handleClick,
      icon: 'user',
    });
    const button = getByRole('button');
    button.focus();
    fireEvent.click(button);

    expect(counter).toEqual(1);
  });

  it('should not execute action when disabled', () => {
    let counter = 0;
    const handleClick = () => (counter = 1);
    const { getByRole } = renderButton({
      onClick: handleClick,
      icon: 'user',
      disabled: true,
    });
    const button = getByRole('button');
    fireEvent.click(button);

    expect(counter).toEqual(0);
    expect(button).toBeDisabled();
  });

  describe('accessible name', () => {
    it('should use a consumer-supplied aria-label instead of the icon name', () => {
      const { getByRole } = renderButton({ icon: 'trash', 'aria-label': 'Delete item' });
      expect(getByRole('button')).toHaveAttribute('aria-label', 'Delete item');
    });

    let warn: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
      warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    });

    afterEach(() => {
      warn.mockRestore();
    });

    it('should fall back to the icon name, as words, when aria-label is an empty string', () => {
      const { getByRole } = renderButton({ icon: 'trash', 'aria-label': '' });
      expect(getByRole('button', { name: 'Trash' })).toBeInTheDocument();
    });

    it('should turn a kebab-case icon name into a readable fallback name', () => {
      const { getByRole, queryByRole } = renderButton({ icon: 'dots-vertical' });
      expect(getByRole('button', { name: 'Dots vertical' })).toBeInTheDocument();
      expect(queryByRole('button', { name: 'dots-vertical' })).toBeNull();
    });

    it('should warn once per instance when it has no explicit name', () => {
      const { rerender } = renderButton({ icon: 'dots-vertical' });
      rerender(<IconButton icon="dots-vertical" />);

      expect(warn).toHaveBeenCalledTimes(1);
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('dots-vertical'));
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('aria-label'));
    });

    it('should not warn when a name is supplied', () => {
      renderButton({ icon: 'trash', 'aria-label': 'Delete item' });
      renderButton({ icon: 'trash', title: 'Delete item' });
      renderCUI(
        <>
          <span id="delete-label">Delete item</span>
          <IconButton
            icon="trash"
            aria-labelledby="delete-label"
          />
        </>
      );

      expect(warn).not.toHaveBeenCalled();
    });

    it('should not warn in a production build', async () => {
      vi.stubEnv('NODE_ENV', 'production');
      vi.resetModules();
      const { IconButton: ProductionIconButton } =
        await import('@/components/IconButton');

      renderCUI(<ProductionIconButton icon="dots-vertical" />);

      expect(warn).not.toHaveBeenCalled();
      vi.unstubAllEnvs();
      vi.resetModules();
    });

    it('should take its name from aria-labelledby without adding an aria-label', () => {
      const { getByRole } = renderCUI(
        <>
          <span id="delete-label">Delete item</span>
          <IconButton
            icon="trash"
            aria-labelledby="delete-label"
          />
        </>
      );
      const button = getByRole('button', { name: 'Delete item' });
      expect(button).not.toHaveAttribute('aria-label');
    });

    it('should take its name from title without adding an aria-label', () => {
      const { getByRole } = renderButton({ icon: 'trash', title: 'Delete item' });
      const button = getByRole('button', { name: 'Delete item' });
      expect(button).not.toHaveAttribute('aria-label');
    });

    it('should hide the inner icon so the button exposes a single accessible name', () => {
      const { getByRole, queryByRole } = renderButton({
        icon: 'trash',
        'aria-label': 'Delete item',
      });
      expect(getByRole('button')).toHaveAttribute('aria-label', 'Delete item');
      expect(queryByRole('img')).not.toBeInTheDocument();
    });
  });

  describe('Button HTML types', () => {
    it('should default to type=button, so it does not submit its enclosing form', () => {
      const handleSubmit = vi.fn();

      const { getByRole } = renderCUI(
        <form onSubmit={handleSubmit}>
          <IconButton icon="user" />
        </form>
      );

      const button = getByRole('button');

      expect(button).toHaveAttribute('type', 'button');
      fireEvent.click(button);
      expect(handleSubmit).not.toHaveBeenCalled();
    });

    it.each(['submit', 'button', 'reset'] as const)(
      'should use htmlType to set type=%s',
      type => {
        const { getByRole } = renderButton({ icon: 'user', htmlType: type });
        const button = getByRole('button');
        expect(button).toHaveAttribute('type', type);
      }
    );
  });
});
