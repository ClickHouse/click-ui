import { fireEvent } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { RadioGroup } from '@/components/RadioGroup';
import { RadioGroupProps } from '@/components/RadioGroup';
import { renderCUI } from '@/utils/test-utils';

const radioGroupCss = readFileSync(join(__dirname, 'RadioGroup.module.css'), 'utf8');

describe('RadioGroup', () => {
  const renderRadioGroup = (props: RadioGroupProps) =>
    renderCUI(
      <RadioGroup
        inline
        {...props}
      >
        <RadioGroup.Item
          id="RadioButton1"
          label="Radio Button1"
          value="RadioButton1"
        />
        <RadioGroup.Item
          label="Radio Button2"
          value="RadioButton2"
          id="RadioButton2"
        />
        <RadioGroup.Item
          label="Radio Button3"
          value="RadioButton3"
          id="RadioButton3"
        />
      </RadioGroup>
    );

  it('should execute action on click', () => {
    const handleClick = vi.fn();
    const { getByLabelText } = renderRadioGroup({
      onValueChange: handleClick,
    });
    const radio = getByLabelText('Radio Button1');
    expect(radio).not.toBeChecked();
    fireEvent.click(radio);
    expect(radio).toBeChecked();
    expect(radio).toHaveAttribute('data-checked');
    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(handleClick.mock.calls[0][0]).toBe('RadioButton1');
  });

  it('should not execute action on click if the radio is disabled', () => {
    const handleClick = vi.fn();
    const { getByLabelText } = renderRadioGroup({
      onValueChange: handleClick,
      disabled: true,
    });
    const radio = getByLabelText('Radio Button2');
    expect(radio).not.toBeChecked();
    expect(radio).not.toBeNull();
    fireEvent.click(radio);
    expect(radio).not.toBeChecked();
    expect(handleClick).toHaveBeenCalledTimes(0);
  });

  it('exposes a radiogroup with one radio per item, named by its label', () => {
    const { getByRole, getAllByRole } = renderRadioGroup({
      defaultValue: 'RadioButton2',
    });
    expect(getByRole('radiogroup')).toHaveAttribute('aria-orientation', 'horizontal');
    expect(getAllByRole('radio')).toHaveLength(3);
    expect(getByRole('radio', { name: 'Radio Button2' })).toBeChecked();
    expect(getByRole('radio', { name: 'Radio Button1' })).not.toBeChecked();
  });

  it('follows a controlled value', () => {
    const { getByRole } = renderRadioGroup({ value: 'RadioButton3' });
    fireEvent.click(getByRole('radio', { name: 'Radio Button1' }));
    expect(getByRole('radio', { name: 'Radio Button3' })).toBeChecked();
    expect(getByRole('radio', { name: 'Radio Button1' })).not.toBeChecked();
  });

  it('marks every radio disabled when the group is disabled', () => {
    const { getAllByRole } = renderRadioGroup({ disabled: true });
    getAllByRole('radio').forEach(radio => {
      expect(radio).toBeDisabled();
      expect(radio).toHaveAttribute('aria-disabled', 'true');
      expect(radio).toHaveAttribute('data-disabled');
    });
  });

  it('disables a single item and puts the item id on the control', () => {
    const { getByRole } = renderCUI(
      <RadioGroup>
        <RadioGroup.Item
          id="first"
          label="First"
          value="first"
          disabled
        />
        <RadioGroup.Item
          label="Second"
          value="second"
        />
      </RadioGroup>
    );
    const first = getByRole('radio', { name: 'First' });
    expect(first).toBeDisabled();
    expect(first).toHaveAttribute('id', 'first');
    expect(getByRole('radio', { name: 'Second' })).toBeEnabled();
  });

  it('shows the error message', () => {
    const { getByText } = renderRadioGroup({ error: 'Pick one' });
    expect(getByText('Pick one')).toBeInTheDocument();
  });

  it('names an item by a string label', () => {
    const { getByRole } = renderRadioGroup({});
    expect(getByRole('radio', { name: 'Radio Button1' })).not.toHaveAttribute(
      'aria-label'
    );
  });

  it('names an item by the text of a JSX label', () => {
    const { getByRole } = renderCUI(
      <RadioGroup>
        <RadioGroup.Item
          value="pro"
          label={
            <span>
              Pro <em>plan</em>
            </span>
          }
        />
      </RadioGroup>
    );
    expect(getByRole('radio', { name: 'Pro plan' })).toBeInTheDocument();
  });

  it('puts a consumer aria-label, aria-labelledby and aria-describedby on the radio', () => {
    const { getByRole } = renderCUI(
      <RadioGroup>
        <span id="plan-heading">Plan</span>
        <span id="plan-hint">Billed monthly</span>
        <RadioGroup.Item
          value="free"
          aria-label="Free plan"
          aria-describedby="plan-hint"
        />
        <RadioGroup.Item
          value="pro"
          label="Pro"
          aria-labelledby="plan-heading"
        />
      </RadioGroup>
    );
    const free = getByRole('radio', { name: 'Free plan' });
    expect(free).toHaveAccessibleDescription('Billed monthly');
    expect(free.parentElement).not.toHaveAttribute('aria-label');
    expect(getByRole('radio', { name: 'Plan' })).toBeInTheDocument();
  });

  // jsdom applies no CSS Modules and has no layout (`offsetParent` is always
  // null), so check the two halves: the hidden input is a child of the item,
  // and the item's rule positions it.
  it('keeps the hidden form input inside its positioned item', () => {
    const { getByRole } = renderRadioGroup({});
    const item = getByRole('radio', { name: 'Radio Button1' }).parentElement;
    const input = item?.querySelector('input[type="radio"]');
    expect(input?.parentElement).toBe(item);
    expect(input).toHaveStyle({ position: 'absolute' });
    expect(item?.className).toMatch(/item/);
    expect(radioGroupCss).toMatch(/\.item\.item \{[^}]*position: relative;/);
  });
});
