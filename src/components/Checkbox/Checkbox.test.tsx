import { fireEvent } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRef } from 'react';
import { Checkbox } from '@/components/Checkbox';
import { CheckboxProps } from '@/components/Checkbox';
import { renderCUI } from '@/utils/test-utils';

const checkboxCss = readFileSync(join(__dirname, 'Checkbox.module.css'), 'utf8');

describe('Checkbox', () => {
  const renderCheckbox = (props: CheckboxProps) => renderCUI(<Checkbox {...props} />);

  it('should execute action on click', () => {
    let counter = 0;
    const handleClick = () => counter++;
    const { getByTestId } = renderCheckbox({
      onCheckedChange: handleClick,
      label: 'Accept terms and conditions',
    });
    const checkbox = getByTestId('checkbox');
    fireEvent.click(checkbox);

    expect(counter).toEqual(1);
  });

  it('should not execute action on click if the checkbox is disabled', () => {
    let counter = 0;
    const handleClick = () => counter++;
    const { getByTestId } = renderCheckbox({
      onCheckedChange: handleClick,
      label: 'Accept terms and conditions',
      disabled: true,
    });

    const checkbox = getByTestId('checkbox');

    // The disabled cursor is asserted via the visual-regression spec in
    // tests/forms/checkbox.spec.ts. jsdom does not compute styles from
    // imported CSS Modules, so we check the semantic disabled state here
    // and rely on Playwright snapshots for the rendered `cursor: not-allowed`.
    expect(checkbox).toBeDisabled();
    expect(checkbox).toHaveAttribute('data-disabled');

    fireEvent.click(checkbox);

    expect(counter).toEqual(0);
  });

  it('renders a checkbox named by its label', () => {
    const { getByRole } = renderCheckbox({ label: 'Accept terms' });
    const checkbox = getByRole('checkbox', { name: 'Accept terms' });
    expect(checkbox).not.toBeChecked();
    expect(checkbox).toBeEnabled();
  });

  it('reflects a controlled checked value', () => {
    const { getByRole } = renderCheckbox({ label: 'Accept terms', checked: true });
    const checkbox = getByRole('checkbox');
    expect(checkbox).toBeChecked();
    expect(checkbox).toHaveAttribute('data-checked');
  });

  it('reflects the indeterminate state', () => {
    const { getByRole, queryByRole } = renderCheckbox({
      label: 'Select all',
      checked: 'indeterminate',
    });
    const checkbox = getByRole('checkbox');
    expect(checkbox).toHaveAttribute('aria-checked', 'mixed');
    expect(checkbox).toHaveAttribute('data-indeterminate');
    // The indicator icon is decorative: `aria-checked="mixed"` carries the state.
    expect(checkbox.querySelector('svg')).toBeInTheDocument();
    expect(queryByRole('img')).not.toBeInTheDocument();
  });

  it('calls onCheckedChange with the next value first', () => {
    const onCheckedChange = vi.fn();
    const { getByRole } = renderCheckbox({ label: 'Accept terms', onCheckedChange });
    fireEvent.click(getByRole('checkbox'));
    expect(onCheckedChange.mock.calls[0][0]).toBe(true);
    fireEvent.click(getByRole('checkbox'));
    expect(onCheckedChange.mock.calls[1][0]).toBe(false);
  });

  it('checks an indeterminate checkbox on click', () => {
    const onCheckedChange = vi.fn();
    const { getByRole } = renderCheckbox({
      label: 'Select all',
      checked: 'indeterminate',
      onCheckedChange,
    });
    fireEvent.click(getByRole('checkbox'));
    expect(onCheckedChange.mock.calls[0][0]).toBe(true);
  });

  it('toggles when its label is clicked', () => {
    const onCheckedChange = vi.fn();
    const { getByText } = renderCheckbox({ label: 'Accept terms', onCheckedChange });
    fireEvent.click(getByText('Accept terms'));
    expect(onCheckedChange).toHaveBeenCalledTimes(1);
  });

  it('sets disabled and aria-disabled when disabled', () => {
    const { getByRole } = renderCheckbox({ label: 'Accept terms', disabled: true });
    const checkbox = getByRole('checkbox');
    expect(checkbox).toBeDisabled();
    expect(checkbox).toHaveAttribute('aria-disabled', 'true');
  });

  it('forwards ref, id and data-testid to the control', () => {
    const ref = createRef<HTMLButtonElement>();
    const { getByRole } = renderCUI(
      <Checkbox
        ref={ref}
        id="terms"
        data-testid="terms-checkbox"
        label="Accept terms"
      />
    );
    const checkbox = getByRole('checkbox');
    expect(ref.current).toBe(checkbox);
    expect(checkbox).toHaveAttribute('id', 'terms');
    expect(checkbox).toHaveAttribute('data-testid', 'terms-checkbox');
  });

  it('is named by a string label', () => {
    const { getByRole } = renderCheckbox({ label: 'Accept terms' });
    const checkbox = getByRole('checkbox', { name: 'Accept terms' });
    expect(checkbox).not.toHaveAttribute('aria-label');
  });

  it('is named by the text of a JSX label', () => {
    const { getByRole } = renderCheckbox({
      label: (
        <span>
          Accept <a href="#terms">the terms</a>
        </span>
      ),
    });
    expect(getByRole('checkbox', { name: 'Accept the terms' })).toBeInTheDocument();
  });

  it('keeps a consumer aria-label and aria-labelledby', () => {
    const { getByRole } = renderCUI(
      <>
        <span id="terms-heading">Terms</span>
        <Checkbox aria-label="Select row" />
        <Checkbox
          label="Accept"
          aria-labelledby="terms-heading"
        />
      </>
    );
    expect(getByRole('checkbox', { name: 'Select row' })).toBeInTheDocument();
    expect(getByRole('checkbox', { name: 'Terms' })).toBeInTheDocument();
  });

  // jsdom applies no CSS Modules and has no layout (`offsetParent` is always
  // null), so check the two halves: the hidden input is a child of the wrapper,
  // and the wrapper's rule positions it.
  it('keeps the hidden form input inside its positioned wrapper', () => {
    const { getByRole } = renderCheckbox({ label: 'Accept terms' });
    const wrapper = getByRole('checkbox').parentElement;
    const input = wrapper?.querySelector('input[type="checkbox"]');
    expect(input?.parentElement).toBe(wrapper);
    expect(input).toHaveStyle({ position: 'absolute' });
    expect(wrapper?.className).toMatch(/wrapper/);
    expect(checkboxCss).toMatch(/\.wrapper\.wrapper \{[^}]*position: relative;/);
  });
});
