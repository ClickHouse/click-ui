import { fireEvent } from '@testing-library/dom';
import { VerticalStepper } from '@/components/VerticalStepper';
import { renderCUI } from '@/utils/test-utils';
interface Props {
  activeIndex?: number;
  completed?: number[];
  showItems?: number[];
}
const label1Click = vi.fn();
const label2Click = vi.fn();
const label3Click = vi.fn();
const label4Click = vi.fn();
describe('VerticalStepper', () => {
  const renderVerticalStepper = ({
    activeIndex = 1,
    completed = [],
    showItems = [],
  }: Props) =>
    renderCUI(
      <VerticalStepper
        type="numbered"
        data-testid="stepper"
      >
        <VerticalStepper.Step
          onClick={label1Click}
          label="Label 1"
          data-testid="stepper-1"
          status={
            activeIndex === 1
              ? 'active'
              : completed.includes(1)
                ? 'complete'
                : 'incomplete'
          }
          collapsed={!showItems.includes(1)}
        >
          <div data-testid="stepper-value-1">Text Value 1</div>
        </VerticalStepper.Step>
        <VerticalStepper.Step
          onClick={label2Click}
          label="Label 2"
          data-testid="stepper-2"
          status={
            activeIndex === 2
              ? 'active'
              : completed.includes(2)
                ? 'complete'
                : 'incomplete'
          }
          collapsed={!showItems.includes(2)}
        >
          <div data-testid="stepper-value-2">Text Value 2</div>
        </VerticalStepper.Step>
        <VerticalStepper.Step
          onClick={label3Click}
          label="Label 3"
          data-testid="stepper-3"
          status={
            activeIndex === 3
              ? 'active'
              : completed.includes(3)
                ? 'complete'
                : 'incomplete'
          }
          collapsed={!showItems.includes(3)}
        >
          <div data-testid="stepper-value-3">Text Value 3</div>
        </VerticalStepper.Step>
        <VerticalStepper.Step
          onClick={label4Click}
          label="Label 4"
          data-testid="stepper-4"
          status={
            activeIndex === 4
              ? 'active'
              : completed.includes(4)
                ? 'complete'
                : 'incomplete'
          }
          collapsed={!showItems.includes(4)}
        >
          <div data-testid="stepper-value-4">Text Value 4</div>
        </VerticalStepper.Step>
      </VerticalStepper>
    );

  test('renders Stepper', () => {
    const { queryAllByTestId } = renderVerticalStepper({});
    expect(queryAllByTestId('stepper')).toHaveLength(1);
    expect(queryAllByTestId('stepper-1')).toHaveLength(1);
    expect(queryAllByTestId('stepper-2')).toHaveLength(1);
    expect(queryAllByTestId('stepper-3')).toHaveLength(1);
    expect(queryAllByTestId('stepper-4')).toHaveLength(1);
    expect(queryAllByTestId('stepper-value-1')).toHaveLength(1);
    expect(queryAllByTestId('stepper-value-2')).toHaveLength(0);
    expect(queryAllByTestId('stepper-value-3')).toHaveLength(0);
    expect(queryAllByTestId('stepper-value-4')).toHaveLength(0);
  });

  test('step triggers have type="button" so they do not submit a form', () => {
    const { getByTestId } = renderVerticalStepper({});
    expect(getByTestId('stepper-1')).toHaveAttribute('type', 'button');
  });

  test('inactive step is disabled', () => {
    const { queryAllByTestId, getByTestId } = renderVerticalStepper({});

    expect(queryAllByTestId('stepper-4')).toHaveLength(1);
    fireEvent.click(getByTestId('stepper-4'));
    expect(label4Click).not.toHaveBeenCalled();
  });

  test('complete step is clickable', () => {
    const { queryAllByTestId, getByTestId } = renderVerticalStepper({
      activeIndex: 2,
      completed: [1],
    });

    expect(queryAllByTestId('stepper-1')).toHaveLength(1);
    fireEvent.click(getByTestId('stepper-1'));
    expect(label1Click).toHaveBeenCalled();
  });

  test('a step without onClick renders its label but no button', () => {
    const { getByText, queryByRole } = renderCUI(
      <VerticalStepper>
        <VerticalStepper.Step
          label="Request enablement"
          status="complete"
        />
      </VerticalStepper>
    );

    expect(getByText('Request enablement')).toBeInTheDocument();
    expect(queryByRole('button')).not.toBeInTheDocument();
  });

  test('a step with onClick renders a button named by its label', () => {
    const { getByRole } = renderCUI(
      <VerticalStepper>
        <VerticalStepper.Step
          label="Request enablement"
          status="active"
          onClick={() => {}}
        />
      </VerticalStepper>
    );

    expect(getByRole('button', { name: 'Request enablement' })).toBeInTheDocument();
  });

  test('a step without onClick passes its attributes to the header', () => {
    const { getByTestId } = renderCUI(
      <VerticalStepper>
        <VerticalStepper.Step
          label="Request enablement"
          status="complete"
          collapsed={false}
          data-testid="timeline-step"
          className="timeline-header"
        >
          Opened by support
        </VerticalStepper.Step>
      </VerticalStepper>
    );

    expect(getByTestId('timeline-step')).toHaveTextContent(/^Request enablement$/);
    expect(getByTestId('timeline-step')).toHaveClass('timeline-header');
  });

  test('a disabled complete step with onClick renders a disabled button', () => {
    const { getByRole } = renderCUI(
      <VerticalStepper type="bulleted">
        <VerticalStepper.Step
          label="Request enablement"
          status="complete"
          disabled
          onClick={() => {}}
        />
      </VerticalStepper>
    );

    expect(getByRole('button', { name: 'Request enablement' })).toBeDisabled();
  });

  test('show items with collapsible false ', () => {
    const { queryAllByTestId } = renderVerticalStepper({
      activeIndex: 2,
      completed: [1],
      showItems: [1],
    });

    expect(queryAllByTestId('stepper-value-1')).toHaveLength(1);
    expect(queryAllByTestId('stepper-value-2')).toHaveLength(1);
    expect(queryAllByTestId('stepper-value-3')).toHaveLength(0);
  });
});
