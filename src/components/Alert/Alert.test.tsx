import { Alert, AlertProps, WarningAlert } from '@/components/Alert';
import { Icon } from '@/components/Icon';
import { fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderCUI } from '@/utils/test-utils';
import styles from './Alert.module.css';
import iconStyles from '@/components/Icon/Icon.module.css';

describe('Alert', () => {
  const renderAlert = (props: AlertProps) => renderCUI(<Alert {...props} />);

  const withExactText = (value: string) => (_content: string, node: Element | null) =>
    Boolean(
      node &&
      node.textContent === value &&
      Array.from(node.children).every(child => child.textContent !== value)
    );

  it('renders the dismiss button with type="button" so it does not submit a form', () => {
    const handleSubmit = vi.fn(e => e.preventDefault());
    const { getByTestId } = renderCUI(
      <form onSubmit={handleSubmit}>
        <Alert
          text="In a form"
          dismissible
        />
      </form>
    );

    const dismissButton = getByTestId('click-alert-dismiss-button');
    expect(dismissButton).toHaveAttribute('type', 'button');

    fireEvent.click(dismissButton);
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it('renders a dismissible banner with a single, named dismiss button', () => {
    const { getAllByRole } = renderAlert({
      text: 'Banner alert',
      type: 'banner',
      dismissible: true,
    });

    const buttons = getAllByRole('button');
    expect(buttons).toHaveLength(1);
    expect(buttons[0]).toHaveAccessibleName('Close');
  });

  it('forwards a consumer className onto the root element (does not overwrite it)', () => {
    const { getByTestId } = renderAlert({
      text: 'With custom class',
      className: 'custom-class',
    });

    const root = getByTestId('click-alert');
    expect(root).toHaveClass('custom-class');
    // the component's own base class must still be present alongside it
    expect(root.className).not.toBe('custom-class');
  });

  it.each([
    ['neutral', 'info-in-circle'],
    ['info', 'info-in-circle'],
    ['success', 'check'],
    ['warning', 'warning'],
    ['danger', 'warning'],
  ] as const)('renders the %s state with the %s icon', (state, iconName) => {
    const { getByTestId } = renderAlert({ text: 'State icon', state });
    const { container } = renderCUI(<Icon name={iconName} />);

    // The state icon is decorative, so it is compared by glyph, not by name.
    const icon = getByTestId('click-alert').querySelector('svg');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
    expect(icon?.innerHTML).toEqual(container.querySelector('svg')?.innerHTML);
  });

  it.each([
    ['small', 'svg-wrapper_size_sm'],
    ['medium', 'svg-wrapper_size_md'],
  ] as const)('renders the %s alert icon with the %s class', (size, sizeClass) => {
    const { getByTestId } = renderAlert({ text: 'Sized icon', size });

    const icon = getByTestId('click-alert').querySelector('svg');
    expect(icon?.parentElement).toHaveClass(iconStyles[sizeClass]);
  });

  it.each([
    ['small', 'svg-wrapper_size_sm'],
    ['medium', 'svg-wrapper_size_md'],
  ] as const)('renders a custom icon at the %s alert size', (size, sizeClass) => {
    const { getByTestId } = renderAlert({
      text: 'Custom icon',
      size,
      customIcon: 'star',
    });
    const { container } = renderCUI(<Icon name="star" />);

    const icon = getByTestId('click-alert').querySelector('svg');
    expect(icon?.innerHTML).toEqual(container.querySelector('svg')?.innerHTML);
    expect(icon?.parentElement).toHaveClass(iconStyles[sizeClass]);
  });

  it('renders the default alert with a small info-in-circle icon', () => {
    const { getByTestId } = renderAlert({ text: 'Default' });
    const { container } = renderCUI(<Icon name="info-in-circle" />);

    const icon = getByTestId('click-alert').querySelector('svg');
    expect(icon?.innerHTML).toEqual(container.querySelector('svg')?.innerHTML);
    expect(icon?.parentElement).toHaveClass(iconStyles['svg-wrapper_size_sm']);
  });

  it('given a dismissible alert, should not be visible after dismissing it', async () => {
    const text = 'Test alert component';
    const { queryAllByText, getByTestId } = renderAlert({
      text,
      dismissible: true,
    });

    expect(queryAllByText(text).length).toEqual(1);

    const dismissButton = getByTestId('click-alert-dismiss-button');
    userEvent.click(dismissButton);
    await waitFor(() => expect(queryAllByText(text).length).toEqual(0));
  });

  it('names the dismiss button "Close" and hides its icon', () => {
    const { getByRole } = renderAlert({ text: 'Dismissible', dismissible: true });

    const button = getByRole('button', { name: 'Close' });
    expect(button).toHaveAttribute('aria-label', 'Close');
    expect(button.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(button.querySelector('svg')).not.toHaveAttribute('aria-label');
  });

  it('dismisses from the keyboard and calls onDismiss', async () => {
    const onDismiss = vi.fn();
    const { getByRole, queryByTestId } = renderAlert({
      text: 'Dismissible',
      dismissible: true,
      onDismiss,
    });

    await userEvent.tab();
    expect(getByRole('button', { name: 'Close' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');

    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(queryByTestId('click-alert')).not.toBeInTheDocument();
  });

  it('does not forward preserveLineBreaks onto the root element', () => {
    const { getByTestId } = renderAlert({
      text: 'body',
      preserveLineBreaks: true,
    });

    const root = getByTestId('click-alert');
    expect(root).not.toHaveAttribute('preserveLineBreaks');
    expect(root).not.toHaveAttribute('preservelinebreaks');
  });

  it('does not apply pre-wrap to string text by default', () => {
    const { getByText } = renderAlert({
      text: 'line 1\nline 2',
    });

    const body = getByText(withExactText('line 1\nline 2'));

    expect(body).not.toHaveClass(styles['alert__text_pre-wrap']);
  });

  it('preserves line breaks in string text when preserveLineBreaks is true', () => {
    const { getByText } = renderAlert({
      text: 'line 1\nline 2',
      preserveLineBreaks: true,
    });

    const body = getByText(withExactText('line 1\nline 2'));

    expect(body).toHaveClass(styles['alert__text_pre-wrap']);
  });

  it('preserves line breaks on WarningAlert when preserveLineBreaks is true', () => {
    const { getByText } = renderCUI(
      <WarningAlert
        text={'line 1\nline 2'}
        preserveLineBreaks
      />
    );
    const body = getByText(withExactText('line 1\nline 2'));

    expect(body).toHaveClass(styles['alert__text_pre-wrap']);
  });

  it('does not apply pre-wrap to ReactNode text when preserveLineBreaks is true', () => {
    const { getByText } = renderAlert({
      text: <span>{'line 1\nline 2'}</span>,
      preserveLineBreaks: true,
    });

    const body = getByText(withExactText('line 1\nline 2'));

    expect(body.tagName).toBe('SPAN');
    expect(body.parentElement).not.toHaveClass(styles['alert__text_pre-wrap']);
  });
});
