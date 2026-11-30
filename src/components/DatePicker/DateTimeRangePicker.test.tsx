import { useState } from 'react';
import { screen, within } from '@testing-library/react';
import { renderCUI } from '@/utils/test-utils';
import { DateTimeRangePicker, DateTimeRangePickerProps } from './DateTimeRangePicker';
import userEvent from '@testing-library/user-event';
import { getPredefinedTimePeriodsForDateTimePicker } from './utils';

interface ControlledDateTimeRangePickerProps extends Omit<
  DateTimeRangePickerProps,
  'endDate' | 'startDate'
> {
  initialEndDate?: Date;
  initialStartDate?: Date;
  normalizeDate?: (date: Date) => Date;
}

const copyDate = (date: Date): Date => {
  return new Date(date.getTime());
};

// Passes every selected range back as new Date objects, like a parent that keeps the range in the URL
const ControlledDateTimeRangePicker = ({
  initialEndDate,
  initialStartDate,
  normalizeDate = copyDate,
  onSelectDateRange,
  ...props
}: ControlledDateTimeRangePickerProps) => {
  const [range, setRange] = useState({
    endDate: initialEndDate,
    startDate: initialStartDate,
  });

  const handleSelectDateRange: DateTimeRangePickerProps['onSelectDateRange'] = (
    ...args
  ) => {
    onSelectDateRange(...args);
    const [startDate, endDate] = args;
    setRange({
      endDate: normalizeDate(endDate),
      startDate: normalizeDate(startDate),
    });
  };

  return (
    <DateTimeRangePicker
      {...props}
      endDate={range.endDate}
      onSelectDateRange={handleSelectDateRange}
      startDate={range.startDate}
    />
  );
};

const openPicker = async (): Promise<void> => {
  await userEvent.click(screen.getByTestId('datetimepicker-input'));
};

const getTimeField = (): HTMLInputElement => {
  const field = within(screen.getByRole('tabpanel')).getByRole('textbox', {
    name: 'Time',
  });
  if (!(field instanceof HTMLInputElement)) {
    throw new Error('The time field is not an input');
  }
  return field;
};

const getTriggerText = (): string | null => {
  return screen.getByTestId('datetimepicker-input').textContent;
};

describe('DateTimeRangePicker', () => {
  it('opens the calendar on click', async () => {
    const handleSelectDate = vi.fn();

    const { getByTestId, queryByTestId } = renderCUI(
      <DateTimeRangePicker onSelectDateRange={handleSelectDate} />
    );

    expect(queryByTestId('datepicker-calendar-container')).not.toBeInTheDocument();

    await userEvent.click(getByTestId('datetimepicker-input'));

    expect(queryByTestId('datepicker-calendar-container')).toBeVisible();
  });

  it('puts the data-testid on the trigger that opens the calendar', async () => {
    const { getByTestId, queryByTestId } = renderCUI(
      <DateTimeRangePicker
        data-testid="start-date-picker"
        onSelectDateRange={vi.fn()}
      />
    );

    const trigger = getByTestId('start-date-picker');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(trigger);

    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    expect(queryByTestId('datepicker-calendar-container')).toBeVisible();
  });

  it('sets the value of the DatePicker input start date to the start date passed in', () => {
    const handleSelectDate = vi.fn();
    const startDate = new Date('07-04-2020');
    const { getByTestId } = renderCUI(
      <DateTimeRangePicker
        startDate={startDate}
        onSelectDateRange={handleSelectDate}
      />
    );

    expect(getByTestId('datetimepicker-input').textContent).toBe(
      'Jul 04, 12:00 am – end date'
    );
  });

  it('sets the value of the DatePicker input end date to the end date passed in', () => {
    const handleSelectDate = vi.fn();
    const startDate = new Date('07-04-2020');
    const endDate = new Date('07-05-2020');
    const { getByTestId } = renderCUI(
      <DateTimeRangePicker
        startDate={startDate}
        endDate={endDate}
        onSelectDateRange={handleSelectDate}
      />
    );

    expect(getByTestId('datetimepicker-input').textContent).toBe(
      'Jul 04, 12:00 am – Jul 05, 12:00 am'
    );
  });

  it('opens the calendar when responsivePositioning is disabled', async () => {
    const handleSelectDate = vi.fn();

    const { getByTestId, queryByTestId } = renderCUI(
      <DateTimeRangePicker
        onSelectDateRange={handleSelectDate}
        responsivePositioning={false}
      />
    );

    expect(queryByTestId('datepicker-calendar-container')).not.toBeInTheDocument();

    await userEvent.click(getByTestId('datetimepicker-input'));

    expect(queryByTestId('datepicker-calendar-container')).toBeVisible();
  });

  it('handles only passing in end date, but not start date', () => {
    const handleSelectDate = vi.fn();
    const endDate = new Date('07-05-2020');
    const { getByTestId } = renderCUI(
      <DateTimeRangePicker
        endDate={endDate}
        onSelectDateRange={handleSelectDate}
      />
    );

    expect(getByTestId('datetimepicker-input').textContent).toBe(
      'start date – Jul 05, 12:00 am'
    );
  });

  describe('selecting dates', () => {
    beforeAll(() => {
      vi.setSystemTime(new Date('07-04-2020'));
    });

    afterAll(() => {
      vi.useRealTimers();
    });

    it('calls onSelectDateRange when an end date is selected and passes in the selected date range', async () => {
      const handleSelectDate = vi.fn();

      const { getByTestId, getByText } = renderCUI(
        <DateTimeRangePicker onSelectDateRange={handleSelectDate} />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));

      await userEvent.click(getByText('Start date'));
      await userEvent.click(getByText('4'));

      expect(handleSelectDate).not.toHaveBeenCalled();

      await userEvent.click(getByText('End date'));
      await userEvent.click(getByText('10'));

      const [startDate, endDate] = handleSelectDate.mock.lastCall ?? [];

      expect(startDate).toEqual(new Date('2020-07-04 12:00.00'));
      expect(endDate).toEqual(new Date('2020-07-10 12:00.00'));
    });

    it('omits predefinedDateLabel when selecting an end date via the calendar', async () => {
      const handleSelectDate = vi.fn();

      const { getByTestId, getByText } = renderCUI(
        <DateTimeRangePicker onSelectDateRange={handleSelectDate} />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));

      await userEvent.click(getByText('Start date'));
      await userEvent.click(getByText('4'));

      await userEvent.click(getByText('End date'));
      await userEvent.click(getByText('10'));

      const [, , predefinedDateLabel] = handleSelectDate.mock.lastCall ?? [];

      expect(predefinedDateLabel).toBeUndefined();
    });

    it('omits predefinedDateLabel when selecting a start date via the calendar after end date is set', async () => {
      const handleSelectDate = vi.fn();

      const { getByTestId, getByText } = renderCUI(
        <DateTimeRangePicker onSelectDateRange={handleSelectDate} />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));

      await userEvent.click(getByTestId('tabbed-calendar-trigger-end'));
      await userEvent.click(getByText('10'));

      await userEvent.click(getByTestId('tabbed-calendar-trigger-start'));
      await userEvent.click(getByText('4'));

      const [, , predefinedDateLabel] = handleSelectDate.mock.lastCall ?? [];

      expect(predefinedDateLabel).toBeUndefined();
    });

    it('allows setting a new start date by clicking any date', async () => {
      const handleSelectDate = vi.fn();

      const { getByTestId, getByText } = renderCUI(
        <DateTimeRangePicker onSelectDateRange={handleSelectDate} />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));
      await userEvent.click(getByText('Start date'));

      await userEvent.click(getByText('4'));

      await userEvent.click(getByText('10'));

      expect(getByTestId('datetimepicker-input').textContent).toBe(
        'Jul 10, 12:00 pm – end date'
      );
    });

    describe('Selecting a date and a time', () => {
      beforeEach(() => {
        vi.setSystemTime(new Date('07-04-2020 11:30 AM'));
      });

      afterEach(() => {
        vi.useRealTimers();
      });

      it('selects the start date with a time of noon', async () => {
        const handleSelectDate = vi.fn();

        const { getByTestId, getByText } = renderCUI(
          <DateTimeRangePicker onSelectDateRange={handleSelectDate} />
        );

        await userEvent.click(getByTestId('datetimepicker-input'));
        await userEvent.click(getByText('4'));

        expect(getByTestId('datetimepicker-input').textContent).toBe(
          'Jul 04, 12:00 pm – end date'
        );
      });

      it("sets the start date's time", async () => {
        const handleSelectDate = vi.fn();

        const { getByRole, getByTestId, getByText } = renderCUI(
          <DateTimeRangePicker onSelectDateRange={handleSelectDate} />
        );

        await userEvent.click(getByTestId('datetimepicker-input'));
        await userEvent.click(getByText('4'));

        await userEvent.click(getByTestId('date-time-picker-time-input'));

        // delete 0-0-:-2-1 (12:00)
        await userEvent.keyboard(
          '{backspace}{backspace}{backspace}{backspace}{backspace}1:30'
        );
        await userEvent.click(getByRole('button', { name: 'am' }));

        expect(getByTestId('datetimepicker-input').textContent).toBe(
          'Jul 04, 01:30 am – end date'
        );
      });

      it('keeps the selected meridiem when Enter commits the time', async () => {
        const handleSelectDate = vi.fn();

        const { getByTestId, getByText } = renderCUI(
          <DateTimeRangePicker onSelectDateRange={handleSelectDate} />
        );

        await userEvent.click(getByTestId('datetimepicker-input'));
        await userEvent.click(getByText('4'));

        const timeInput = getByTestId('date-time-picker-time-input');
        await userEvent.click(timeInput);

        // delete 0-0-:-2-1 (12:00)
        await userEvent.keyboard(
          '{backspace}{backspace}{backspace}{backspace}{backspace}2:37'
        );

        expect(getByTestId('datetimepicker-input').textContent).toBe(
          'Jul 04, 02:37 pm – end date'
        );

        await userEvent.keyboard('{Enter}');

        expect(getByTestId('datetimepicker-input').textContent).toBe(
          'Jul 04, 02:37 pm – end date'
        );
      });

      it('selects the end date with a time of noon', async () => {
        const handleSelectDate = vi.fn();

        const { getByRole, getByTestId, getByText } = renderCUI(
          <DateTimeRangePicker onSelectDateRange={handleSelectDate} />
        );

        await userEvent.click(getByTestId('datetimepicker-input'));
        await userEvent.click(getByText('4'));
        await userEvent.click(getByTestId('date-time-picker-time-input'));

        // delete 0-0-:-2-1 (12:00)
        await userEvent.keyboard(
          '{backspace}{backspace}{backspace}{backspace}{backspace}11:37'
        );
        await userEvent.click(getByRole('button', { name: 'pm' }));

        await userEvent.click(getByText('End date'));
        await userEvent.click(getByText('11'));

        expect(getByTestId('datetimepicker-input').textContent).toBe(
          'Jul 04, 11:37 pm – Jul 11, 12:00 pm'
        );
      });

      it("sets the end date's time", async () => {
        const handleSelectDate = vi.fn();

        const { getByRole, getByTestId, getByText } = renderCUI(
          <DateTimeRangePicker onSelectDateRange={handleSelectDate} />
        );

        await userEvent.click(getByTestId('datetimepicker-input'));
        await userEvent.click(getByText('4'));
        await userEvent.click(getByTestId('date-time-picker-time-input'));

        // delete 0-0-:-2-1 (12:00)
        await userEvent.keyboard(
          '{backspace}{backspace}{backspace}{backspace}{backspace}2:37'
        );
        await userEvent.click(getByRole('button', { name: 'pm' }));

        await userEvent.click(getByText('End date'));
        await userEvent.click(getByText('11'));
        await userEvent.click(getByTestId('date-time-picker-time-input'));
        await userEvent.keyboard(
          '{backspace}{backspace}{backspace}{backspace}{backspace}8:15'
        );
        await userEvent.click(getByRole('button', { name: 'am' }));

        expect(getByTestId('datetimepicker-input').textContent).toBe(
          'Jul 04, 02:37 pm – Jul 11, 08:15 am'
        );
      });

      it("retains the start date's time if time is set and date is changed", async () => {
        const handleSelectDate = vi.fn();

        const { getByTestId, getByText } = renderCUI(
          <DateTimeRangePicker onSelectDateRange={handleSelectDate} />
        );

        await userEvent.click(getByTestId('datetimepicker-input'));
        await userEvent.click(getByText('4'));
        await userEvent.click(getByTestId('date-time-picker-time-input'));

        // delete 0-0-:-2-1 (12:00)
        await userEvent.keyboard(
          '{backspace}{backspace}{backspace}{backspace}{backspace}2:37'
        );

        expect(getByTestId('datetimepicker-input').textContent).toBe(
          'Jul 04, 02:37 pm – end date'
        );

        await userEvent.click(getByText('5'));

        expect(getByTestId('datetimepicker-input').textContent).toBe(
          'Jul 05, 02:37 pm – end date'
        );
      });

      it("retains the end date's time if time is set and date is changed", async () => {
        const handleSelectDate = vi.fn();

        const { getByTestId, getByText } = renderCUI(
          <DateTimeRangePicker onSelectDateRange={handleSelectDate} />
        );

        await userEvent.click(getByTestId('datetimepicker-input'));
        await userEvent.click(getByTestId('tabbed-calendar-trigger-end'));

        await userEvent.click(getByText('4'));
        await userEvent.click(getByTestId('date-time-picker-time-input'));

        // delete 0-0-:-2-1 (12:00)
        await userEvent.keyboard(
          '{backspace}{backspace}{backspace}{backspace}{backspace}3:15'
        );

        expect(getByTestId('datetimepicker-input').textContent).toBe(
          'start date – Jul 04, 03:15 pm'
        );

        await userEvent.click(getByText('10'));

        expect(getByTestId('datetimepicker-input').textContent).toBe(
          'start date – Jul 10, 03:15 pm'
        );
      });

      it('can select an end date before a start date is selected', async () => {
        const handleSelectDate = vi.fn();

        const { getByTestId, getByText } = renderCUI(
          <DateTimeRangePicker onSelectDateRange={handleSelectDate} />
        );

        await userEvent.click(getByTestId('datetimepicker-input'));

        await userEvent.click(getByTestId('tabbed-calendar-trigger-end'));

        await userEvent.click(getByText('4'));

        expect(getByTestId('datetimepicker-input').textContent).toBe(
          'start date – Jul 04, 12:00 pm'
        );
      });

      it("calls handleSelectDate when changing the end date's time if start date is set", async () => {
        const handleSelectDate = vi.fn();

        const { getByTestId, getByText } = renderCUI(
          <DateTimeRangePicker onSelectDateRange={handleSelectDate} />
        );

        await userEvent.click(getByTestId('datetimepicker-input'));
        await userEvent.click(getByText('4'));

        await userEvent.click(getByTestId('tabbed-calendar-trigger-end'));
        await userEvent.click(getByText('10'));

        expect(handleSelectDate).toHaveBeenCalledOnce();

        await userEvent.click(getByTestId('date-time-picker-time-input'));

        // delete 0-0-:-2-1 (12:00)
        await userEvent.keyboard('{backspace}1');

        // called when deleting the first digit (time is 12:0), then when typing the digit (time is 12:01)
        expect(handleSelectDate).toHaveBeenCalledTimes(3);
      });

      it("calls handleSelectDate when changing the start date's time if end date is set", async () => {
        const handleSelectDate = vi.fn();

        const { getByTestId, getByText } = renderCUI(
          <DateTimeRangePicker onSelectDateRange={handleSelectDate} />
        );

        await userEvent.click(getByTestId('datetimepicker-input'));
        await userEvent.click(getByTestId('tabbed-calendar-trigger-end'));
        await userEvent.click(getByText('10'));

        await userEvent.click(getByTestId('tabbed-calendar-trigger-start'));
        await userEvent.click(getByText('4'));

        expect(handleSelectDate).toHaveBeenCalledOnce();

        await userEvent.click(getByTestId('date-time-picker-time-input'));

        // delete 0-0-:-2-1 (12:00)
        await userEvent.keyboard('{backspace}{backspace}15');

        // called when deleting the first digit (time is 12:0),
        // the second digit (time is 12:) and invalid, so not called
        // then when typing the digits (time is 12:1), then 12:15
        expect(handleSelectDate).toHaveBeenCalledTimes(4);
      });
    });
  });

  describe('disabling dates', () => {
    beforeEach(() => {
      vi.setSystemTime(new Date('07-04-2020 11:30 AM'));
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('allows disabling selecting dates in the future', async () => {
      const startDate = new Date('07-04-2025');
      const handleSelectDate = vi.fn();

      const { getByTestId, findByText } = renderCUI(
        <DateTimeRangePicker
          startDate={startDate}
          futureDatesDisabled={true}
          onSelectDateRange={handleSelectDate}
        />
      );

      userEvent.click(getByTestId('datetimepicker-input'));
      userEvent.click(await findByText('22'));

      expect(handleSelectDate).not.toHaveBeenCalled();
    });

    it('allows restricting the max range length', async () => {
      const startDate = new Date('07-04-2020 11:30');
      const handleSelectDate = vi.fn();

      const { getByTestId, getByText } = renderCUI(
        <DateTimeRangePicker
          startDate={startDate}
          onSelectDateRange={handleSelectDate}
          maxRangeLength={15}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));
      await userEvent.click(getByText('End date'));

      await userEvent.click(getByText('25'));

      expect(handleSelectDate).not.toHaveBeenCalled();

      await userEvent.click(getByText('15'));
      expect(handleSelectDate).toHaveBeenCalled();
    });

    it('measures the max range length in calendar days, ignoring the time of day', async () => {
      const startDate = new Date('07-04-2020 11:30');
      const handleSelectDate = vi.fn();

      const { getByTestId, getByText } = renderCUI(
        <DateTimeRangePicker
          startDate={startDate}
          onSelectDateRange={handleSelectDate}
          maxRangeLength={15}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));
      await userEvent.click(getByText('End date'));

      // Jul 19 would make Jul 4 – Jul 19 a 16 day range.
      await userEvent.click(getByText('19'));
      expect(handleSelectDate).not.toHaveBeenCalled();

      await userEvent.click(getByText('18'));
      expect(handleSelectDate).toHaveBeenCalled();
    });

    it('allows picking an end date before the start date when an end date is already set', async () => {
      const handleSelectDate = vi.fn();
      const startDate = new Date('07-10-2020 12:00');
      const endDate = new Date('07-15-2020 12:00');

      const { getByTestId, getByText } = renderCUI(
        <DateTimeRangePicker
          startDate={startDate}
          endDate={endDate}
          defaultActiveTab="endDate"
          onSelectDateRange={handleSelectDate}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));
      await userEvent.click(getByText('5'));

      expect(getByTestId('datetimepicker-input').textContent).toBe(
        'Jul 10, 12:00 pm – Jul 05, 12:00 pm'
      );
    });
  });

  describe('setting a default active tab', () => {
    beforeEach(() => {
      vi.setSystemTime(new Date('07-04-2020 11:30 AM'));
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('defaults to start date tab when not provided', async () => {
      const handleSelectDate = vi.fn();

      const { getByTestId } = renderCUI(
        <DateTimeRangePicker onSelectDateRange={handleSelectDate} />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));

      expect(getByTestId('tabbed-calendar-trigger-start')).toHaveAttribute(
        'data-state',
        'active'
      );
      expect(getByTestId('tabbed-calendar-trigger-end')).toHaveAttribute(
        'data-state',
        'inactive'
      );
    });

    it('activates the start date tab when defaultActiveTab="startDate"', async () => {
      const handleSelectDate = vi.fn();

      const { getByTestId } = renderCUI(
        <DateTimeRangePicker
          defaultActiveTab="startDate"
          onSelectDateRange={handleSelectDate}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));

      expect(getByTestId('tabbed-calendar-trigger-start')).toHaveAttribute(
        'data-state',
        'active'
      );
      expect(getByTestId('tabbed-calendar-trigger-end')).toHaveAttribute(
        'data-state',
        'inactive'
      );
    });

    it('activates the end date tab when defaultActiveTab="endDate"', async () => {
      const handleSelectDate = vi.fn();

      const { getByTestId } = renderCUI(
        <DateTimeRangePicker
          defaultActiveTab="endDate"
          onSelectDateRange={handleSelectDate}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));

      expect(getByTestId('tabbed-calendar-trigger-end')).toHaveAttribute(
        'data-state',
        'active'
      );
      expect(getByTestId('tabbed-calendar-trigger-start')).toHaveAttribute(
        'data-state',
        'inactive'
      );
    });

    it('applies the clicked date to the end date when defaultActiveTab="endDate"', async () => {
      const handleSelectDate = vi.fn();

      const { getByTestId, getByText } = renderCUI(
        <DateTimeRangePicker
          defaultActiveTab="endDate"
          onSelectDateRange={handleSelectDate}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));
      await userEvent.click(getByText('15'));

      expect(getByTestId('datetimepicker-input').textContent).toBe(
        'start date – Jul 15, 12:00 pm'
      );
    });

    it('allows switching tabs after opening with defaultActiveTab="endDate"', async () => {
      const handleSelectDate = vi.fn();

      const { getByTestId } = renderCUI(
        <DateTimeRangePicker
          defaultActiveTab="endDate"
          onSelectDateRange={handleSelectDate}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));
      await userEvent.click(getByTestId('tabbed-calendar-trigger-start'));

      expect(getByTestId('tabbed-calendar-trigger-start')).toHaveAttribute(
        'data-state',
        'active'
      );
      expect(getByTestId('tabbed-calendar-trigger-end')).toHaveAttribute(
        'data-state',
        'inactive'
      );
    });

    it('honors defaultActiveTab when rendered alongside a predefinedTimesList', async () => {
      const handleSelectDate = vi.fn();
      const predefinedTimesList = getPredefinedTimePeriodsForDateTimePicker();

      const { getByTestId, getByText } = renderCUI(
        <DateTimeRangePicker
          defaultActiveTab="endDate"
          onSelectDateRange={handleSelectDate}
          predefinedTimesList={predefinedTimesList}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));
      await userEvent.click(getByText('Custom time period'));

      expect(getByTestId('tabbed-calendar-trigger-end')).toHaveAttribute(
        'data-state',
        'active'
      );
    });

    describe('useEffect syncing defaultActiveTab', () => {
      it('updates the active tab when defaultActiveTab prop changes after mount', async () => {
        const handleSelectDate = vi.fn();

        const { getByTestId, rerender } = renderCUI(
          <DateTimeRangePicker
            defaultActiveTab="startDate"
            onSelectDateRange={handleSelectDate}
          />
        );

        await userEvent.click(getByTestId('datetimepicker-input'));

        expect(getByTestId('tabbed-calendar-trigger-start')).toHaveAttribute(
          'data-state',
          'active'
        );

        rerender(
          <DateTimeRangePicker
            defaultActiveTab="endDate"
            onSelectDateRange={handleSelectDate}
          />
        );

        expect(getByTestId('tabbed-calendar-trigger-end')).toHaveAttribute(
          'data-state',
          'active'
        );
        expect(getByTestId('tabbed-calendar-trigger-start')).toHaveAttribute(
          'data-state',
          'inactive'
        );
      });

      it('preserves user-selected tab when defaultActiveTab is re-rendered with the same value', async () => {
        const handleSelectDate = vi.fn();

        const { getByTestId, rerender } = renderCUI(
          <DateTimeRangePicker
            defaultActiveTab="startDate"
            onSelectDateRange={handleSelectDate}
          />
        );

        await userEvent.click(getByTestId('datetimepicker-input'));
        await userEvent.click(getByTestId('tabbed-calendar-trigger-end'));

        expect(getByTestId('tabbed-calendar-trigger-end')).toHaveAttribute(
          'data-state',
          'active'
        );

        rerender(
          <DateTimeRangePicker
            defaultActiveTab="startDate"
            onSelectDateRange={handleSelectDate}
          />
        );

        expect(getByTestId('tabbed-calendar-trigger-end')).toHaveAttribute(
          'data-state',
          'active'
        );
        expect(getByTestId('tabbed-calendar-trigger-start')).toHaveAttribute(
          'data-state',
          'inactive'
        );
      });

      it('keeps the active tab stable when defaultActiveTab prop is set to the same value', async () => {
        const handleSelectDate = vi.fn();

        const { getByTestId, rerender } = renderCUI(
          <DateTimeRangePicker
            defaultActiveTab="endDate"
            onSelectDateRange={handleSelectDate}
          />
        );

        await userEvent.click(getByTestId('datetimepicker-input'));

        expect(getByTestId('tabbed-calendar-trigger-end')).toHaveAttribute(
          'data-state',
          'active'
        );

        rerender(
          <DateTimeRangePicker
            defaultActiveTab="endDate"
            onSelectDateRange={handleSelectDate}
          />
        );

        expect(getByTestId('tabbed-calendar-trigger-end')).toHaveAttribute(
          'data-state',
          'active'
        );
      });
    });
  });

  describe('closing the date picker on selecting a date range', () => {
    beforeEach(() => {
      vi.setSystemTime(new Date('07-04-2020 11:30 AM'));
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('keeps the picker open by default once both start and end dates are selected', async () => {
      const handleSelectDate = vi.fn();

      const { getByTestId, getByText, queryByTestId } = renderCUI(
        <DateTimeRangePicker onSelectDateRange={handleSelectDate} />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));

      await userEvent.click(getByText('4'));
      await userEvent.click(getByTestId('tabbed-calendar-trigger-end'));
      await userEvent.click(getByText('10'));

      expect(handleSelectDate).toHaveBeenCalledOnce();
      expect(queryByTestId('datepicker-calendar-container')).toBeVisible();
    });

    it('closes the picker when closeOnDateRangeSelected is true and both dates are selected', async () => {
      const handleSelectDate = vi.fn();

      const { getByTestId, getByText, queryByTestId } = renderCUI(
        <DateTimeRangePicker
          closeOnDateRangeSelected
          onSelectDateRange={handleSelectDate}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));

      await userEvent.click(getByText('4'));
      await userEvent.click(getByTestId('tabbed-calendar-trigger-end'));
      await userEvent.click(getByText('10'));

      expect(queryByTestId('datepicker-calendar-container')).not.toBeInTheDocument();
    });

    it('closes the picker when closeOnDateRangeSelected is true and start date is selected after end date', async () => {
      const handleSelectDate = vi.fn();

      const { getByTestId, getByText, queryByTestId } = renderCUI(
        <DateTimeRangePicker
          closeOnDateRangeSelected
          onSelectDateRange={handleSelectDate}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));

      await userEvent.click(getByTestId('tabbed-calendar-trigger-end'));
      await userEvent.click(getByText('10'));
      await userEvent.click(getByTestId('tabbed-calendar-trigger-start'));
      await userEvent.click(getByText('4'));

      expect(queryByTestId('datepicker-calendar-container')).not.toBeInTheDocument();
    });

    it('keeps the picker open when only the start date has been selected', async () => {
      const handleSelectDate = vi.fn();

      const { getByTestId, getByText, queryByTestId } = renderCUI(
        <DateTimeRangePicker onSelectDateRange={handleSelectDate} />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));
      await userEvent.click(getByText('4'));

      expect(handleSelectDate).not.toHaveBeenCalled();
      expect(queryByTestId('datepicker-calendar-container')).toBeVisible();
    });

    it('keeps the picker open when only the end date has been selected', async () => {
      const handleSelectDate = vi.fn();

      const { getByTestId, getByText, queryByTestId } = renderCUI(
        <DateTimeRangePicker onSelectDateRange={handleSelectDate} />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));
      await userEvent.click(getByTestId('tabbed-calendar-trigger-end'));
      await userEvent.click(getByText('10'));

      expect(handleSelectDate).not.toHaveBeenCalled();
      expect(queryByTestId('datepicker-calendar-container')).toBeVisible();
    });
  });

  describe('not firing onSelectedDate on invalid date ranges', () => {
    beforeEach(() => {
      vi.setSystemTime(new Date('07-10-2020 11:30 AM'));
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    describe('when shouldFireIfInvalid is true', () => {
      it('fires the callback when a new end date lands before the existing start date', async () => {
        const handleSelectDate = vi.fn();
        const startDate = new Date('07-10-2020 12:00');
        const endDate = new Date('07-15-2020 12:00');

        const { getByTestId, getByText } = renderCUI(
          <DateTimeRangePicker
            startDate={startDate}
            endDate={endDate}
            defaultActiveTab="endDate"
            onSelectDateRange={handleSelectDate}
          />
        );

        await userEvent.click(getByTestId('datetimepicker-input'));
        await userEvent.click(getByText('5'));

        expect(handleSelectDate).toHaveBeenCalledOnce();
      });

      it('fires the callback when a new start date lands after the existing end date', async () => {
        const handleSelectDate = vi.fn();
        const startDate = new Date('07-10-2020 12:00');
        const endDate = new Date('07-15-2020 12:00');

        const { getByTestId, getByText } = renderCUI(
          <DateTimeRangePicker
            startDate={startDate}
            endDate={endDate}
            defaultActiveTab="startDate"
            onSelectDateRange={handleSelectDate}
          />
        );

        await userEvent.click(getByTestId('datetimepicker-input'));
        await userEvent.click(getByText('20'));

        expect(handleSelectDate).toHaveBeenCalledOnce();
      });
    });

    describe('when shouldFireIfInvalid is false', () => {
      it('does not fire the callback when a new end date lands before the existing start date', async () => {
        const handleSelectDate = vi.fn();
        const startDate = new Date('07-10-2020 12:00');
        const endDate = new Date('07-15-2020 12:00');

        const { getByTestId, getByText } = renderCUI(
          <DateTimeRangePicker
            startDate={startDate}
            endDate={endDate}
            defaultActiveTab="endDate"
            shouldFireIfInvalid={false}
            onSelectDateRange={handleSelectDate}
          />
        );

        await userEvent.click(getByTestId('datetimepicker-input'));
        await userEvent.click(getByText('5'));

        expect(handleSelectDate).not.toHaveBeenCalled();
      });

      it('does not fire the callback when a new start date lands after the existing end date', async () => {
        const handleSelectDate = vi.fn();
        const startDate = new Date('07-10-2020 12:00');
        const endDate = new Date('07-15-2020 12:00');

        const { getByTestId, getByText } = renderCUI(
          <DateTimeRangePicker
            startDate={startDate}
            endDate={endDate}
            defaultActiveTab="startDate"
            shouldFireIfInvalid={false}
            onSelectDateRange={handleSelectDate}
          />
        );

        await userEvent.click(getByTestId('datetimepicker-input'));
        await userEvent.click(getByText('20'));

        expect(handleSelectDate).not.toHaveBeenCalled();
      });

      it('reflects the invalid selection in the input even though the callback is suppressed', async () => {
        const handleSelectDate = vi.fn();
        const startDate = new Date('07-10-2020 12:00');
        const endDate = new Date('07-15-2020 12:00');

        const { getByTestId, getByText } = renderCUI(
          <DateTimeRangePicker
            startDate={startDate}
            endDate={endDate}
            defaultActiveTab="endDate"
            shouldFireIfInvalid={false}
            onSelectDateRange={handleSelectDate}
          />
        );

        await userEvent.click(getByTestId('datetimepicker-input'));
        await userEvent.click(getByText('5'));

        expect(getByTestId('datetimepicker-input').textContent).toBe(
          'Jul 10, 12:00 pm – Jul 05, 12:00 pm'
        );
      });

      it('fires the callback once the range returns to a valid state', async () => {
        const handleSelectDate = vi.fn();
        const startDate = new Date('07-10-2020 12:00');
        const endDate = new Date('07-15-2020 12:00');

        const { getByTestId, getByText } = renderCUI(
          <DateTimeRangePicker
            startDate={startDate}
            endDate={endDate}
            defaultActiveTab="endDate"
            shouldFireIfInvalid={false}
            onSelectDateRange={handleSelectDate}
          />
        );

        await userEvent.click(getByTestId('datetimepicker-input'));
        await userEvent.click(getByText('5'));
        expect(handleSelectDate).not.toHaveBeenCalled();

        await userEvent.click(getByText('20'));
        expect(handleSelectDate).toHaveBeenCalledOnce();
      });
    });
  });

  describe('showing a validation message', () => {
    beforeEach(() => {
      vi.setSystemTime(new Date('07-10-2020 11:30 AM'));
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('displays the message when an out-of-order range is provided via props', async () => {
      const startDate = new Date('07-15-2020 12:00');
      const endDate = new Date('07-10-2020 12:00');

      const { getByTestId, getByText } = renderCUI(
        <DateTimeRangePicker
          startDate={startDate}
          endDate={endDate}
          onSelectDateRange={vi.fn()}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));

      expect(getByText('End date and time must be after start')).toBeVisible();
    });

    it('shows no message when the range is in order', async () => {
      const startDate = new Date('07-10-2020 12:00');
      const endDate = new Date('07-15-2020 12:00');

      const { getByTestId, queryByText } = renderCUI(
        <DateTimeRangePicker
          startDate={startDate}
          endDate={endDate}
          onSelectDateRange={vi.fn()}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));

      expect(
        queryByText('End date and time must be after start')
      ).not.toBeInTheDocument();
    });

    it('omits the message when only one endpoint is set', async () => {
      const { getByTestId, queryByText } = renderCUI(
        <DateTimeRangePicker
          startDate={new Date('07-15-2020 12:00')}
          onSelectDateRange={vi.fn()}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));

      expect(
        queryByText('End date and time must be after start')
      ).not.toBeInTheDocument();
    });

    it('appears after a user selection creates an out-of-order range', async () => {
      const startDate = new Date('07-10-2020 12:00');
      const endDate = new Date('07-15-2020 12:00');

      const { getByTestId, getByText, queryByText } = renderCUI(
        <DateTimeRangePicker
          startDate={startDate}
          endDate={endDate}
          defaultActiveTab="endDate"
          onSelectDateRange={vi.fn()}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));
      expect(
        queryByText('End date and time must be after start')
      ).not.toBeInTheDocument();

      await userEvent.click(getByText('5'));

      expect(getByText('End date and time must be after start')).toBeVisible();
    });

    it('disappears once the user corrects the range', async () => {
      const startDate = new Date('07-15-2020 12:00');
      const endDate = new Date('07-10-2020 12:00');

      const { getByTestId, getByText, queryByText } = renderCUI(
        <DateTimeRangePicker
          startDate={startDate}
          endDate={endDate}
          defaultActiveTab="endDate"
          onSelectDateRange={vi.fn()}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));
      expect(getByText('End date and time must be after start')).toBeVisible();

      await userEvent.click(getByText('25'));

      expect(
        queryByText('End date and time must be after start')
      ).not.toBeInTheDocument();
    });

    it('remains visible after switching between the start and end tabs', async () => {
      const startDate = new Date('07-15-2020 12:00');
      const endDate = new Date('07-10-2020 12:00');

      const { getByTestId, getByText } = renderCUI(
        <DateTimeRangePicker
          startDate={startDate}
          endDate={endDate}
          defaultActiveTab="startDate"
          onSelectDateRange={vi.fn()}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));
      expect(getByText('End date and time must be after start')).toBeVisible();

      await userEvent.click(getByTestId('tabbed-calendar-trigger-end'));
      expect(getByText('End date and time must be after start')).toBeVisible();
    });
  });

  describe('predefined times', () => {
    beforeEach(() => {
      vi.setSystemTime(new Date('07-04-2020 11:30 AM'));
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it("doesn't show any preselected times if the predefined times list isn't set", async () => {
      const handleSelectDate = vi.fn();

      const { getByTestId, queryByTestId } = renderCUI(
        <DateTimeRangePicker onSelectDateRange={handleSelectDate} />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));

      expect(queryByTestId('predefined-times-list')).not.toBeInTheDocument();
    });

    it('accepts a readonly predefinedTimesList', async () => {
      const predefinedTimesList = [
        {
          dateRange: {
            startDate: new Date('06-27-2020 11:30 AM'),
            endDate: new Date('07-04-2020 11:30 AM'),
          },
          label: 'Past week',
        },
      ] as const;

      const { getByTestId, getByText } = renderCUI(
        <DateTimeRangePicker
          onSelectDateRange={vi.fn()}
          predefinedTimesList={predefinedTimesList}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));

      expect(getByText('Past week')).toBeInTheDocument();
    });

    it('allows showing the full calendar', async () => {
      const handleSelectDate = vi.fn();

      const predefinedTimesList = getPredefinedTimePeriodsForDateTimePicker();
      const { getByTestId, getByText, queryByTestId } = renderCUI(
        <DateTimeRangePicker
          onSelectDateRange={handleSelectDate}
          predefinedTimesList={predefinedTimesList}
        />
      );

      expect(queryByTestId('datepicker-calendar-container')).not.toBeInTheDocument();

      await userEvent.click(getByTestId('datetimepicker-input'));
      await userEvent.click(getByText('Custom time period'));

      expect(getByTestId('datepicker-calendar-container')).toBeInTheDocument();
    });

    it('can select a time', async () => {
      const handleSelectDate = vi.fn();

      const predefinedTimesList = getPredefinedTimePeriodsForDateTimePicker();
      const { getByTestId, getByText } = renderCUI(
        <DateTimeRangePicker
          onSelectDateRange={handleSelectDate}
          predefinedTimesList={predefinedTimesList}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));

      await userEvent.click(getByText('Past 15 minutes'));

      expect(getByTestId('datetimepicker-input').textContent).toBe(
        'Jul 04, 11:15 am – Jul 04, 11:30 am'
      );
    });

    it('passes the predefined label as predefinedDateLabel when a predefined time is selected', async () => {
      const handleSelectDate = vi.fn();

      const predefinedTimesList = getPredefinedTimePeriodsForDateTimePicker();
      const { getByTestId, getByText } = renderCUI(
        <DateTimeRangePicker
          onSelectDateRange={handleSelectDate}
          predefinedTimesList={predefinedTimesList}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));
      await userEvent.click(getByText('Past 15 minutes'));

      const [startDate, endDate, predefinedDateLabel] =
        handleSelectDate.mock.lastCall ?? [];

      expect(startDate).toEqual(new Date('2020-07-04 11:15.00'));
      expect(endDate).toEqual(new Date('2020-07-04 11:30.00'));
      expect(predefinedDateLabel).toBe('Past 15 minutes');
    });

    it('passes the matching label as predefinedDateLabel for any predefined time selection', async () => {
      const handleSelectDate = vi.fn();

      const predefinedTimesList = getPredefinedTimePeriodsForDateTimePicker();
      const { getByTestId, getByText } = renderCUI(
        <DateTimeRangePicker
          onSelectDateRange={handleSelectDate}
          predefinedTimesList={predefinedTimesList}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));
      await userEvent.click(getByText('Past hour'));

      const [, , predefinedDateLabel] = handleSelectDate.mock.lastCall ?? [];

      expect(predefinedDateLabel).toBe('Past hour');
    });

    it('marks the predefined range matching the provided start and end dates as selected', async () => {
      const predefinedTimesList = getPredefinedTimePeriodsForDateTimePicker();
      const pastHour = predefinedTimesList.find(item => item.label === 'Past hour');
      if (!pastHour) {
        throw new Error('expected a "Past hour" predefined range');
      }

      const { getByTestId } = renderCUI(
        <DateTimeRangePicker
          onSelectDateRange={vi.fn()}
          predefinedTimesList={predefinedTimesList}
          startDate={new Date(pastHour.dateRange.startDate)}
          endDate={new Date(pastHour.dateRange.endDate)}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));

      expect(getByTestId('Past hour')).toHaveAttribute('data-selected', 'true');
      expect(getByTestId('Past 15 minutes')).toHaveAttribute('data-selected', 'false');
    });

    it('marks exactly one predefined range as selected for a matching range', async () => {
      const predefinedTimesList = getPredefinedTimePeriodsForDateTimePicker();
      const pastHour = predefinedTimesList.find(item => item.label === 'Past hour');
      if (!pastHour) {
        throw new Error('expected a "Past hour" predefined range');
      }

      const { getByTestId } = renderCUI(
        <DateTimeRangePicker
          onSelectDateRange={vi.fn()}
          predefinedTimesList={predefinedTimesList}
          startDate={new Date(pastHour.dateRange.startDate)}
          endDate={new Date(pastHour.dateRange.endDate)}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));

      const selected = document.querySelectorAll(
        '[data-testid="predefined-times-list"] [data-selected="true"]'
      );
      expect(selected).toHaveLength(1);
    });

    it('marks a multi-day predefined range as selected when the dates were picked by hand', async () => {
      const predefinedTimesList = getPredefinedTimePeriodsForDateTimePicker();
      const pastMonth = predefinedTimesList.find(item => item.label === 'Past month');
      if (!pastMonth) {
        throw new Error('expected a "Past month" predefined range');
      }

      const { getByTestId } = renderCUI(
        <DateTimeRangePicker
          onSelectDateRange={vi.fn()}
          predefinedTimesList={predefinedTimesList}
          startDate={new Date('June 04 2020 12:00')}
          endDate={new Date('July 04 2020 12:00')}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));

      expect(getByTestId('Past month')).toHaveAttribute('data-selected', 'true');

      const selected = document.querySelectorAll(
        '[data-testid="predefined-times-list"] [data-selected="true"]'
      );
      expect(selected).toHaveLength(1);
    });

    it('keeps a predefined range selected when the list is rebuilt on a later render', async () => {
      const pastHour = getPredefinedTimePeriodsForDateTimePicker().find(
        item => item.label === 'Past hour'
      );
      if (!pastHour) {
        throw new Error('expected a "Past hour" predefined range');
      }

      const { getByTestId, rerender } = renderCUI(
        <DateTimeRangePicker
          onSelectDateRange={vi.fn()}
          predefinedTimesList={getPredefinedTimePeriodsForDateTimePicker()}
          startDate={new Date(pastHour.dateRange.startDate)}
          endDate={new Date(pastHour.dateRange.endDate)}
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));

      vi.setSystemTime(new Date('07-04-2020 11:30:20 AM'));

      rerender(
        <DateTimeRangePicker
          onSelectDateRange={vi.fn()}
          predefinedTimesList={getPredefinedTimePeriodsForDateTimePicker()}
          startDate={new Date(pastHour.dateRange.startDate)}
          endDate={new Date(pastHour.dateRange.endDate)}
        />
      );

      expect(getByTestId('Past hour')).toHaveAttribute('data-selected', 'true');
    });
  });

  describe('when configured for the UTC timezone', () => {
    it('checks the predefined range covering the same UTC days as the selection', async () => {
      const predefinedTimesList = [
        {
          dateRange: {
            startDate: new Date('2026-04-24T02:00:00Z'),
            endDate: new Date('2026-05-01T02:00:00Z'),
          },
          label: 'Past week',
        },
        {
          dateRange: {
            startDate: new Date('2026-04-17T02:00:00Z'),
            endDate: new Date('2026-05-01T02:00:00Z'),
          },
          label: 'Past 2 weeks',
        },
      ];

      // The same UTC days as "Past week", at a time that falls on a different local day.
      const { getByTestId } = renderCUI(
        <DateTimeRangePicker
          endDate={new Date('2026-05-01T22:00:00Z')}
          onSelectDateRange={vi.fn()}
          predefinedTimesList={predefinedTimesList}
          startDate={new Date('2026-04-24T22:00:00Z')}
          timezone="UTC"
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));

      expect(getByTestId('Past week')).toHaveAttribute('data-selected', 'true');
      expect(getByTestId('Past 2 weeks')).toHaveAttribute('data-selected', 'false');
    });

    it('renders both endpoints from their UTC date and time fields', () => {
      const startDate = new Date('2026-04-30T08:00:00Z');
      const endDate = new Date('2026-04-30T14:30:00Z');

      const { getByTestId } = renderCUI(
        <DateTimeRangePicker
          endDate={endDate}
          onSelectDateRange={vi.fn()}
          startDate={startDate}
          timezone="UTC"
        />
      );

      expect(getByTestId('datetimepicker-input').textContent).toBe(
        'Apr 30, 08:00 am – Apr 30, 02:30 pm'
      );
    });

    it('populates the time input with the UTC hour and minute of the active side', async () => {
      const startDate = new Date('2026-04-30T08:00:00Z');
      const endDate = new Date('2026-04-30T14:30:00Z');

      const { getAllByTestId, getByTestId } = renderCUI(
        <DateTimeRangePicker
          endDate={endDate}
          onSelectDateRange={vi.fn()}
          startDate={startDate}
          timezone="UTC"
        />
      );

      await userEvent.click(getByTestId('datetimepicker-input'));

      const timeInputs = getAllByTestId('date-time-picker-time-input');
      expect((timeInputs[0] as HTMLInputElement).value).toBe('08:00');
    });
  });

  describe('when the parent passes each selected range back', () => {
    beforeEach(() => {
      vi.setSystemTime(new Date(2026, 10, 18, 11, 20, 35));
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('shows a start time after midnight in the morning', () => {
      renderCUI(
        <ControlledDateTimeRangePicker
          initialEndDate={new Date(2026, 10, 18, 11, 0)}
          initialStartDate={new Date(2026, 10, 18, 0, 30)}
          onSelectDateRange={vi.fn()}
        />
      );

      expect(getTriggerText()).toBe('Nov 18, 12:30 am – Nov 18, 11:00 am');
    });

    it('selects am for a start time after midnight', async () => {
      renderCUI(
        <ControlledDateTimeRangePicker
          initialEndDate={new Date(2026, 10, 18, 11, 0)}
          initialStartDate={new Date(2026, 10, 18, 0, 30)}
          onSelectDateRange={vi.fn()}
        />
      );

      await openPicker();

      expect(screen.getByRole('button', { name: 'am' })).toHaveAttribute(
        'aria-pressed',
        'true'
      );
    });

    it('sends the start time of 00:14 when the user deletes the hour of 10:14 and types 0', async () => {
      const handleSelectDateRange = vi.fn();
      renderCUI(
        <ControlledDateTimeRangePicker
          initialEndDate={new Date(2026, 10, 18, 11, 14)}
          initialStartDate={new Date(2026, 10, 18, 10, 14)}
          onSelectDateRange={handleSelectDateRange}
        />
      );

      await openPicker();
      await userEvent.click(getTimeField());
      await userEvent.keyboard('{Home}{Delete}{Delete}0');

      expect(handleSelectDateRange).toHaveBeenLastCalledWith(
        new Date(2026, 10, 18, 0, 14),
        new Date(2026, 10, 18, 11, 14)
      );
    });

    it('shows a start time of 00:14 typed by the user as 12:14 am', async () => {
      renderCUI(
        <ControlledDateTimeRangePicker
          initialEndDate={new Date(2026, 10, 18, 11, 14)}
          initialStartDate={new Date(2026, 10, 18, 10, 14)}
          onSelectDateRange={vi.fn()}
        />
      );

      await openPicker();
      await userEvent.click(getTimeField());
      await userEvent.keyboard('{Home}{Delete}{Delete}0');

      expect(getTriggerText()).toBe('Nov 18, 12:14 am – Nov 18, 11:14 am');
    });

    it('keeps the hour the user is typing in the time field', async () => {
      renderCUI(
        <ControlledDateTimeRangePicker
          initialEndDate={new Date(2026, 10, 18, 11, 14)}
          initialStartDate={new Date(2026, 10, 18, 10, 14)}
          onSelectDateRange={vi.fn()}
        />
      );

      await openPicker();
      await userEvent.click(getTimeField());
      await userEvent.keyboard('{Home}{Delete}{Delete}0');

      expect(getTimeField()).toHaveValue('0:14');
    });

    it('sends 09:14 when the user replaces the hour of 10:14 with 0 and then 9', async () => {
      const handleSelectDateRange = vi.fn();
      renderCUI(
        <ControlledDateTimeRangePicker
          initialEndDate={new Date(2026, 10, 18, 11, 14)}
          initialStartDate={new Date(2026, 10, 18, 10, 14)}
          onSelectDateRange={handleSelectDateRange}
        />
      );

      await openPicker();
      await userEvent.click(getTimeField());
      await userEvent.keyboard('{Home}{Delete}{Delete}0');
      await userEvent.keyboard('9');

      expect(handleSelectDateRange).toHaveBeenLastCalledWith(
        new Date(2026, 10, 18, 9, 14),
        new Date(2026, 10, 18, 11, 14)
      );
    });

    it('shows a valid range after the user replaces the hour of 10:14 with 0 and then 9', async () => {
      renderCUI(
        <ControlledDateTimeRangePicker
          initialEndDate={new Date(2026, 10, 18, 11, 14)}
          initialStartDate={new Date(2026, 10, 18, 10, 14)}
          onSelectDateRange={vi.fn()}
        />
      );

      await openPicker();
      await userEvent.click(getTimeField());
      await userEvent.keyboard('{Home}{Delete}{Delete}0');
      await userEvent.keyboard('9');

      expect(getTriggerText()).toBe('Nov 18, 09:14 am – Nov 18, 11:14 am');
      expect(getTimeField()).toHaveValue('09:14');
      expect(screen.getByRole('button', { name: 'am' })).toHaveAttribute(
        'aria-pressed',
        'true'
      );
    });

    it('sends midnight when the user types 00:00', async () => {
      const handleSelectDateRange = vi.fn();
      renderCUI(
        <ControlledDateTimeRangePicker
          initialEndDate={new Date(2026, 10, 18, 11, 0)}
          initialStartDate={new Date(2026, 10, 18, 10, 14)}
          onSelectDateRange={handleSelectDateRange}
        />
      );

      await openPicker();
      await userEvent.clear(getTimeField());
      await userEvent.keyboard('00:00');

      expect(handleSelectDateRange).toHaveBeenLastCalledWith(
        new Date(2026, 10, 18, 0, 0),
        new Date(2026, 10, 18, 11, 0)
      );
    });

    it('sends a midnight start date unchanged when the user edits the end time', async () => {
      const handleSelectDateRange = vi.fn();
      renderCUI(
        <ControlledDateTimeRangePicker
          defaultActiveTab="endDate"
          initialEndDate={new Date(2026, 10, 18, 11, 0)}
          initialStartDate={new Date(2026, 10, 18, 0, 0)}
          onSelectDateRange={handleSelectDateRange}
        />
      );

      await openPicker();
      await userEvent.clear(getTimeField());
      await userEvent.keyboard('10:30');

      expect(handleSelectDateRange).toHaveBeenLastCalledWith(
        new Date(2026, 10, 18, 0, 0),
        new Date(2026, 10, 18, 10, 30)
      );
    });

    it('keeps the midnight time when the user clicks another start day', async () => {
      const handleSelectDateRange = vi.fn();
      renderCUI(
        <ControlledDateTimeRangePicker
          initialEndDate={new Date(2026, 10, 18, 11, 0)}
          initialStartDate={new Date(2026, 10, 17, 0, 0)}
          onSelectDateRange={handleSelectDateRange}
        />
      );

      await openPicker();
      await userEvent.click(screen.getByText('16'));

      expect(handleSelectDateRange).toHaveBeenLastCalledWith(
        new Date(2026, 10, 16, 0, 0),
        new Date(2026, 10, 18, 11, 0)
      );
    });

    it('keeps the text the user is typing when the parent drops the seconds', async () => {
      const dropSeconds = (date: Date): Date => {
        const copy = new Date(date.getTime());
        copy.setSeconds(0, 0);
        return copy;
      };
      renderCUI(
        <ControlledDateTimeRangePicker
          initialEndDate={new Date(2026, 10, 18, 21, 0)}
          initialStartDate={new Date(2026, 10, 18, 10, 14, 35, 456)}
          normalizeDate={dropSeconds}
          onSelectDateRange={vi.fn()}
        />
      );

      await openPicker();
      await userEvent.click(getTimeField());
      await userEvent.keyboard('{Home}{Delete}{Delete}19');

      expect(getTimeField()).toHaveValue('19:14');
    });

    it('keeps the text the user is typing when the parent passes a new Date for the same time', async () => {
      const { rerender } = renderCUI(
        <DateTimeRangePicker
          endDate={new Date(2026, 10, 18, 11, 0)}
          onSelectDateRange={vi.fn()}
          startDate={new Date(2026, 10, 18, 10, 14)}
        />
      );

      await openPicker();
      await userEvent.type(getTimeField(), '{Delete}', {
        initialSelectionEnd: 2,
        initialSelectionStart: 0,
      });
      rerender(
        <DateTimeRangePicker
          endDate={new Date(2026, 10, 18, 11, 0)}
          onSelectDateRange={vi.fn()}
          startDate={new Date(2026, 10, 18, 10, 14)}
        />
      );

      expect(getTimeField()).toHaveValue(':14');
    });

    it('sends 00:15 when the user changes only the minutes of 12:14 am', async () => {
      const handleSelectDateRange = vi.fn();
      renderCUI(
        <ControlledDateTimeRangePicker
          initialEndDate={new Date(2026, 10, 18, 11, 14)}
          initialStartDate={new Date(2026, 10, 18, 0, 14)}
          onSelectDateRange={handleSelectDateRange}
        />
      );

      await openPicker();
      await userEvent.click(getTimeField());
      await userEvent.keyboard('{End}{Backspace}5');

      expect(handleSelectDateRange).toHaveBeenLastCalledWith(
        new Date(2026, 10, 18, 0, 15),
        new Date(2026, 10, 18, 11, 14)
      );
    });

    it('keeps 12:14 am when the user presses Enter in the time field', async () => {
      const handleSelectDateRange = vi.fn();
      renderCUI(
        <ControlledDateTimeRangePicker
          initialEndDate={new Date(2026, 10, 18, 11, 14)}
          initialStartDate={new Date(2026, 10, 18, 0, 14)}
          onSelectDateRange={handleSelectDateRange}
        />
      );

      await openPicker();
      await userEvent.click(getTimeField());
      await userEvent.keyboard('{Enter}');

      expect(handleSelectDateRange).toHaveBeenLastCalledWith(
        new Date(2026, 10, 18, 0, 14),
        new Date(2026, 10, 18, 11, 14)
      );
    });

    it('reads a typed 12 as noon when pm is selected', async () => {
      const handleSelectDateRange = vi.fn();
      renderCUI(
        <ControlledDateTimeRangePicker
          initialEndDate={new Date(2026, 10, 18, 21, 0)}
          initialStartDate={new Date(2026, 10, 18, 13, 0)}
          onSelectDateRange={handleSelectDateRange}
        />
      );

      await openPicker();
      await userEvent.clear(getTimeField());
      await userEvent.keyboard('12:30');

      expect(handleSelectDateRange).toHaveBeenLastCalledWith(
        new Date(2026, 10, 18, 12, 30),
        new Date(2026, 10, 18, 21, 0)
      );
    });

    it('sends midnight when the user types 00:00 with pm selected', async () => {
      const handleSelectDateRange = vi.fn();
      renderCUI(
        <ControlledDateTimeRangePicker
          initialEndDate={new Date(2026, 10, 18, 14, 0)}
          initialStartDate={new Date(2026, 10, 18, 13, 0)}
          onSelectDateRange={handleSelectDateRange}
        />
      );

      await openPicker();
      await userEvent.clear(getTimeField());
      await userEvent.keyboard('00:00');

      expect(handleSelectDateRange).toHaveBeenLastCalledWith(
        new Date(2026, 10, 18, 0, 0),
        new Date(2026, 10, 18, 14, 0)
      );
    });

    it('selects am when the user types 00:00 with pm selected', async () => {
      renderCUI(
        <ControlledDateTimeRangePicker
          initialEndDate={new Date(2026, 10, 18, 14, 0)}
          initialStartDate={new Date(2026, 10, 18, 13, 0)}
          onSelectDateRange={vi.fn()}
        />
      );

      await openPicker();
      await userEvent.clear(getTimeField());
      await userEvent.keyboard('00:00');

      expect(screen.getByRole('button', { name: 'am' })).toHaveAttribute(
        'aria-pressed',
        'true'
      );
    });

    it('keeps pm when the user replaces the 2 of 02:14 pm with 9', async () => {
      const handleSelectDateRange = vi.fn();
      renderCUI(
        <ControlledDateTimeRangePicker
          initialEndDate={new Date(2026, 10, 18, 23, 0)}
          initialStartDate={new Date(2026, 10, 18, 14, 14)}
          onSelectDateRange={handleSelectDateRange}
        />
      );

      await openPicker();
      await userEvent.click(getTimeField());
      await userEvent.keyboard('{Home}{ArrowRight}{Delete}9');

      expect(handleSelectDateRange).toHaveBeenLastCalledWith(
        new Date(2026, 10, 18, 21, 14),
        new Date(2026, 10, 18, 23, 0)
      );
    });

    it('shows noon when the parent changes 00:00 typed by the user to noon', async () => {
      const { rerender } = renderCUI(
        <DateTimeRangePicker
          endDate={new Date(2026, 10, 18, 14, 0)}
          onSelectDateRange={vi.fn()}
          startDate={new Date(2026, 10, 18, 13, 0)}
        />
      );

      await openPicker();
      await userEvent.clear(getTimeField());
      await userEvent.keyboard('00:00');
      rerender(
        <DateTimeRangePicker
          endDate={new Date(2026, 10, 18, 14, 0)}
          onSelectDateRange={vi.fn()}
          startDate={new Date(2026, 10, 18, 12, 0)}
        />
      );

      expect(getTimeField()).toHaveValue('12:00');
    });

    it('shows the new time when the parent changes the date while the time field is open', async () => {
      const { rerender } = renderCUI(
        <DateTimeRangePicker
          endDate={new Date(2026, 10, 18, 11, 0)}
          onSelectDateRange={vi.fn()}
          startDate={new Date(2026, 10, 18, 10, 14)}
        />
      );

      await openPicker();
      rerender(
        <DateTimeRangePicker
          endDate={new Date(2026, 10, 18, 11, 0)}
          onSelectDateRange={vi.fn()}
          startDate={new Date(2026, 10, 18, 8, 5)}
        />
      );

      expect(getTimeField()).toHaveValue('08:05');
    });

    it('shows the new time when the parent changes only the minutes', async () => {
      const { rerender } = renderCUI(
        <DateTimeRangePicker
          endDate={new Date(2026, 10, 18, 11, 0)}
          onSelectDateRange={vi.fn()}
          startDate={new Date(2026, 10, 18, 10, 14)}
        />
      );

      await openPicker();
      rerender(
        <DateTimeRangePicker
          endDate={new Date(2026, 10, 18, 11, 0)}
          onSelectDateRange={vi.fn()}
          startDate={new Date(2026, 10, 18, 10, 45)}
        />
      );

      expect(getTimeField()).toHaveValue('10:45');
    });

    it('shows the new time when the parent changes only the seconds and seconds are shown', async () => {
      const { rerender } = renderCUI(
        <DateTimeRangePicker
          endDate={new Date(2026, 10, 18, 11, 0)}
          onSelectDateRange={vi.fn()}
          shouldShowSeconds
          startDate={new Date(2026, 10, 18, 10, 14, 5)}
        />
      );

      await openPicker();
      rerender(
        <DateTimeRangePicker
          endDate={new Date(2026, 10, 18, 11, 0)}
          onSelectDateRange={vi.fn()}
          shouldShowSeconds
          startDate={new Date(2026, 10, 18, 10, 14, 30)}
        />
      );

      expect(getTimeField()).toHaveValue('10:14:30');
    });

    it('shows the new time when the parent moves a typed 24-hour time by 12 hours', async () => {
      const { rerender } = renderCUI(
        <DateTimeRangePicker
          endDate={new Date(2026, 10, 18, 22, 0)}
          onSelectDateRange={vi.fn()}
          startDate={new Date(2026, 10, 18, 10, 14)}
        />
      );

      await openPicker();
      await userEvent.clear(getTimeField());
      await userEvent.keyboard('19:14');
      rerender(
        <DateTimeRangePicker
          endDate={new Date(2026, 10, 18, 22, 0)}
          onSelectDateRange={vi.fn()}
          startDate={new Date(2026, 10, 18, 7, 14)}
        />
      );

      expect(getTimeField()).toHaveValue('07:14');
    });

    it('shows a time the user typed earlier when the parent changes the date back to it', async () => {
      const { rerender } = renderCUI(
        <DateTimeRangePicker
          endDate={new Date(2026, 10, 18, 11, 0)}
          onSelectDateRange={vi.fn()}
          startDate={new Date(2026, 10, 18, 10, 14)}
        />
      );

      await openPicker();
      await userEvent.clear(getTimeField());
      await userEvent.keyboard('9:14');
      rerender(
        <DateTimeRangePicker
          endDate={new Date(2026, 10, 18, 11, 0)}
          onSelectDateRange={vi.fn()}
          startDate={new Date(2026, 10, 18, 8, 5)}
        />
      );
      rerender(
        <DateTimeRangePicker
          endDate={new Date(2026, 10, 18, 11, 0)}
          onSelectDateRange={vi.fn()}
          startDate={new Date(2026, 10, 18, 9, 14)}
        />
      );

      expect(getTimeField()).toHaveValue('09:14');
    });
  });

  describe('typing on the day clocks move forward', () => {
    let originalTimezone: string | undefined;

    beforeEach(() => {
      originalTimezone = process.env.TZ;
      process.env.TZ = 'Europe/Berlin';
    });

    afterEach(() => {
      if (originalTimezone === undefined) {
        delete process.env.TZ;
      } else {
        process.env.TZ = originalTimezone;
      }
    });

    it('keeps the text the user is typing when an hour typed on the way does not exist', async () => {
      const handleSelectDateRange = vi.fn();
      renderCUI(
        <ControlledDateTimeRangePicker
          initialEndDate={new Date(2026, 2, 29, 23, 0)}
          initialStartDate={new Date(2026, 2, 29, 10, 14)}
          onSelectDateRange={handleSelectDateRange}
        />
      );

      await openPicker();
      await userEvent.type(getTimeField(), '{Delete}20', {
        initialSelectionEnd: 2,
        initialSelectionStart: 0,
      });

      expect(getTimeField()).toHaveValue('20:14');
      expect(handleSelectDateRange).toHaveBeenLastCalledWith(
        new Date(2026, 2, 29, 20, 14),
        new Date(2026, 2, 29, 23, 0)
      );
    });
  });

  describe('clicking a day when future dates are disabled', () => {
    beforeEach(() => {
      vi.setSystemTime(new Date(2026, 10, 18, 11, 20, 35));
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('uses the current minute for a start date on today, when noon is still ahead', async () => {
      const handleSelectDateRange = vi.fn();
      renderCUI(
        <DateTimeRangePicker
          endDate={new Date(2026, 10, 18, 11, 20, 35)}
          futureDatesDisabled
          onSelectDateRange={handleSelectDateRange}
        />
      );

      await openPicker();
      await userEvent.click(screen.getByText('18'));

      expect(handleSelectDateRange).toHaveBeenLastCalledWith(
        new Date(2026, 10, 18, 11, 20),
        new Date(2026, 10, 18, 11, 20, 35)
      );
    });

    it('uses the current minute for an end date on today, when noon is still ahead', async () => {
      const handleSelectDateRange = vi.fn();
      renderCUI(
        <DateTimeRangePicker
          defaultActiveTab="endDate"
          futureDatesDisabled
          onSelectDateRange={handleSelectDateRange}
          startDate={new Date(2026, 10, 17, 9, 0)}
        />
      );

      await openPicker();
      await userEvent.click(screen.getByText('18'));

      expect(handleSelectDateRange).toHaveBeenLastCalledWith(
        new Date(2026, 10, 17, 9, 0),
        new Date(2026, 10, 18, 11, 20)
      );
    });

    it('uses noon for a past day', async () => {
      const handleSelectDateRange = vi.fn();
      renderCUI(
        <DateTimeRangePicker
          endDate={new Date(2026, 10, 18, 11, 0)}
          futureDatesDisabled
          onSelectDateRange={handleSelectDateRange}
        />
      );

      await openPicker();
      await userEvent.click(screen.getByText('17'));

      expect(handleSelectDateRange).toHaveBeenLastCalledWith(
        new Date(2026, 10, 17, 12, 0),
        new Date(2026, 10, 18, 11, 0)
      );
    });

    it('uses the current time when the time already set would be ahead of now on today', async () => {
      renderCUI(
        <DateTimeRangePicker
          futureStartDatesDisabled
          onSelectDateRange={vi.fn()}
          startDate={new Date(2026, 10, 17, 18, 0)}
        />
      );

      await openPicker();
      await userEvent.click(screen.getByText('18'));

      expect(getTriggerText()).toBe('Nov 18, 11:20 am – end date');
    });

    it('shows the current time in the time field after the time is moved back to now', async () => {
      renderCUI(
        <DateTimeRangePicker
          futureStartDatesDisabled
          onSelectDateRange={vi.fn()}
          startDate={new Date(2026, 10, 17, 18, 0)}
        />
      );

      await openPicker();
      await userEvent.click(screen.getByText('18'));

      expect(getTimeField()).toHaveValue('11:20');
      expect(screen.getByRole('button', { name: 'am' })).toHaveAttribute(
        'aria-pressed',
        'true'
      );
    });

    it('still uses noon for an end date on today when only future start dates are disabled', async () => {
      const handleSelectDateRange = vi.fn();
      renderCUI(
        <DateTimeRangePicker
          defaultActiveTab="endDate"
          futureStartDatesDisabled
          onSelectDateRange={handleSelectDateRange}
          startDate={new Date(2026, 10, 17, 9, 0)}
        />
      );

      await openPicker();
      await userEvent.click(screen.getByText('18'));

      expect(handleSelectDateRange).toHaveBeenLastCalledWith(
        new Date(2026, 10, 17, 9, 0),
        new Date(2026, 10, 18, 12, 0)
      );
    });

    it('gives a valid range when today is clicked for the end and then for the start in the same minute', async () => {
      const handleSelectDateRange = vi.fn();
      renderCUI(
        <ControlledDateTimeRangePicker
          defaultActiveTab="endDate"
          futureDatesDisabled
          onSelectDateRange={handleSelectDateRange}
          shouldFireIfInvalid={false}
        />
      );

      await openPicker();
      await userEvent.click(screen.getByText('18'));
      vi.setSystemTime(new Date(2026, 10, 18, 11, 20, 41));
      await userEvent.click(screen.getByText('Start date'));
      await userEvent.click(screen.getByText('18'));

      expect(handleSelectDateRange).toHaveBeenLastCalledWith(
        new Date(2026, 10, 18, 11, 20),
        new Date(2026, 10, 18, 11, 20)
      );
    });

    it('keeps the current second but not the milliseconds when seconds are shown', async () => {
      vi.setSystemTime(new Date(2026, 10, 18, 11, 20, 35, 250));
      const handleSelectDateRange = vi.fn();
      renderCUI(
        <DateTimeRangePicker
          endDate={new Date(2026, 10, 18, 11, 20, 35, 250)}
          futureDatesDisabled
          onSelectDateRange={handleSelectDateRange}
          shouldShowSeconds
        />
      );

      await openPicker();
      await userEvent.click(screen.getByText('18'));

      expect(handleSelectDateRange).toHaveBeenLastCalledWith(
        new Date(2026, 10, 18, 11, 20, 35),
        new Date(2026, 10, 18, 11, 20, 35, 250)
      );
    });

    it('uses the current minute for today in the UTC timezone, when noon UTC is still ahead', async () => {
      vi.setSystemTime(new Date(Date.UTC(2026, 10, 18, 11, 20, 35)));
      const handleSelectDateRange = vi.fn();
      renderCUI(
        <DateTimeRangePicker
          endDate={new Date(Date.UTC(2026, 10, 18, 11, 20, 35))}
          futureDatesDisabled
          onSelectDateRange={handleSelectDateRange}
          timezone="UTC"
        />
      );

      await openPicker();
      await userEvent.click(screen.getByText('18'));

      expect(handleSelectDateRange).toHaveBeenLastCalledWith(
        new Date(Date.UTC(2026, 10, 18, 11, 20)),
        new Date(Date.UTC(2026, 10, 18, 11, 20, 35))
      );
    });
  });
});
