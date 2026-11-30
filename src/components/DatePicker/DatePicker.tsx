import { KeyboardEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { isSameDate, UseCalendarOptions } from '@h6s/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/react/popover';
import { Body, CalendarRenderer, DatePickerInput, DateTableCell } from './Common';
import {
  isDateNotInAllowList,
  shiftFromTimezone,
  shiftToTimezone,
  Timezone,
} from './utils';
import { useResolvedPortalContainer } from '@/providers/PortalContext';
import styles from './DatePicker.module.css';

const DAYS_IN_WEEK = 7;

// The day in the tab order: the selected date, else today. It takes focus on open.
const FOCUSED_DAY_SELECTOR = '[role="gridcell"][tabindex="0"]';

interface CalendarProps {
  allowOnlyDatesList?: readonly Date[];
  calendarBody: Body;
  closeDatepicker: () => void;
  futureDatesDisabled: boolean;
  selectedDate?: Date;
  setSelectedDate: (selectedDate: Date) => void;
  focusOnOpen?: boolean;
  timezone: Timezone;
}

const Calendar = ({
  allowOnlyDatesList,
  calendarBody,
  closeDatepicker,
  futureDatesDisabled,
  selectedDate,
  setSelectedDate,
  focusOnOpen = false,
  timezone,
}: CalendarProps) => {
  const allDays = calendarBody.value.flatMap(week => week.value);
  const totalDays = allDays.length;

  const today = shiftToTimezone(new Date(), timezone);

  const shiftedSelected = selectedDate
    ? shiftToTimezone(selectedDate, timezone)
    : undefined;

  const shiftedAllowList = useMemo(() => {
    return allowOnlyDatesList?.map(date => {
      return shiftToTimezone(date, timezone);
    });
  }, [allowOnlyDatesList, timezone]);

  const initialFocusIndex = allDays.findIndex(day =>
    shiftedSelected
      ? isSameDate(shiftedSelected, day.value)
      : isSameDate(today, day.value)
  );

  const [focusedDayIndex, setFocusedDayIndex] = useState<number>(
    initialFocusIndex >= 0 ? initialFocusIndex : 0
  );
  const dayRefs = useRef<Array<HTMLTableCellElement | null>>([]);

  useEffect(() => {
    dayRefs.current[focusedDayIndex]?.focus();
  }, [focusedDayIndex]);

  useEffect(() => {
    if (focusOnOpen && initialFocusIndex >= 0) {
      const timeoutId = setTimeout(() => {
        dayRefs.current[initialFocusIndex]?.focus();
      }, 0);
      return () => clearTimeout(timeoutId);
    }
  }, [focusOnOpen, initialFocusIndex]);

  const onDayKeyDown = useCallback(
    (
      event: KeyboardEvent<HTMLTableCellElement>,
      index: number,
      fullDate: Date,
      isDisabled: boolean
    ) => {
      let newIndex = index;

      switch (event.key) {
        case 'ArrowRight':
          event.preventDefault();
          newIndex = (index + 1) % totalDays;
          break;
        case 'ArrowLeft':
          event.preventDefault();
          newIndex = (index - 1 + totalDays) % totalDays;
          break;
        case 'ArrowDown':
          event.preventDefault();
          newIndex = (index + DAYS_IN_WEEK) % totalDays;
          break;
        case 'ArrowUp':
          event.preventDefault();
          newIndex = (index - DAYS_IN_WEEK + totalDays) % totalDays;
          break;
        case 'Enter':
        case ' ':
          event.preventDefault();
          if (!isDisabled) {
            setSelectedDate(shiftFromTimezone(fullDate, timezone));
            closeDatepicker();
          }
          return;
        default:
          return;
      }

      setFocusedDayIndex(newIndex);
      dayRefs.current[newIndex]?.focus();
    },
    [totalDays, setSelectedDate, closeDatepicker, timezone]
  );

  let dayIndex = 0;

  return calendarBody.value.map(({ key: weekKey, value: week }) => {
    return (
      <tr key={weekKey}>
        {week.map(({ date, isCurrentMonth, key: dayKey, value: fullDate }) => {
          const isSelected = shiftedSelected && isSameDate(shiftedSelected, fullDate);
          const isPresent = isSameDate(today, fullDate);

          const isNotAllowed = isDateNotInAllowList(shiftedAllowList, fullDate);

          const isFutureDisabled = futureDatesDisabled && fullDate > today;
          const isDisabled = isNotAllowed || isFutureDisabled;
          const currentIndex = dayIndex;
          dayIndex++;

          const handleClick = () => {
            if (isDisabled) {
              return false;
            }
            setSelectedDate(shiftFromTimezone(fullDate, timezone));
            closeDatepicker();
          };

          return (
            <DateTableCell
              ref={el => {
                dayRefs.current[currentIndex] = el;
              }}
              isCurrentMonth={isCurrentMonth}
              isDisabled={isDisabled}
              isSelected={Boolean(isSelected)}
              isPresent={isPresent}
              key={dayKey}
              onClick={handleClick}
              onKeyDown={e => onDayKeyDown(e, currentIndex, fullDate, isDisabled)}
              tabIndex={currentIndex === focusedDayIndex ? 0 : -1}
              role="gridcell"
              aria-label={fullDate.toDateString()}
            >
              {date}
            </DateTableCell>
          );
        })}
      </tr>
    );
  });
};

export interface DatePickerProps {
  allowOnlyDatesList?: readonly Date[];
  container?: HTMLElement | null;
  'data-testid'?: string;
  date?: Date;
  disabled?: boolean;
  futureDatesDisabled?: boolean;
  onSelectDate: (selectedDate: Date) => void;
  placeholder?: string;
  /** Has no effect: the calendar popup always stays inside the viewport. */
  responsivePositioning?: boolean;
  timezone?: Timezone;
}

export const DatePicker = ({
  allowOnlyDatesList,
  container,
  'data-testid': dataTestId,
  date,
  disabled = false,
  futureDatesDisabled = false,
  onSelectDate,
  placeholder,
  timezone = 'system',
}: DatePickerProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [partialYear, setPartialYear] = useState<number>();
  const [partialMonth, setPartialMonth] = useState<number>();
  const [autoFocusCalendar, setAutoFocusCalendar] = useState<boolean>(false);

  const calendarOptions: UseCalendarOptions = {};
  const portalContainer = useResolvedPortalContainer(container);

  if (selectedDate) {
    calendarOptions.defaultDate = selectedDate;
  }

  useEffect(() => {
    if (date) {
      setSelectedDate(date);
    }
  }, [date]);

  const resetPartialState = useCallback(() => {
    setPartialYear(undefined);
    setPartialMonth(undefined);
  }, []);

  const onOpenChange = useCallback(
    (open: boolean) => {
      setIsOpen(open);
      if (!open) {
        resetPartialState();
        setAutoFocusCalendar(false);
      }
    },
    [resetPartialState]
  );

  const onCloseDatePicker = useCallback(() => {
    setIsOpen(false);
    resetPartialState();
  }, [resetPartialState]);

  const onDateSelect = useCallback(
    (date: Date): void => {
      setSelectedDate(date);
      onSelectDate(date);
      resetPartialState();
    },
    [onSelectDate, resetPartialState]
  );

  const onYearSelect = useCallback((year: number) => {
    setPartialYear(year);
    setPartialMonth(undefined);
  }, []);

  const onMonthSelect = useCallback((year: number, month: number) => {
    setPartialYear(year);
    setPartialMonth(month);
  }, []);

  const onTriggerKeyDown = useCallback((e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsOpen(true);
      setAutoFocusCalendar(true);
    }
  }, []);

  return (
    <Popover
      onOpenChange={onOpenChange}
      open={isOpen}
    >
      <PopoverTrigger
        className={styles['popover-trigger']}
        data-testid={dataTestId}
        disabled={disabled}
        onKeyDown={onTriggerKeyDown}
      >
        <DatePickerInput
          disabled={disabled}
          isActive={isOpen}
          partialMonth={partialMonth}
          partialYear={partialYear}
          placeholder={placeholder}
          selectedDate={selectedDate}
          timezone={timezone}
        />
      </PopoverTrigger>
      <PopoverContent
        className={styles['popover-content']}
        align="start"
        container={portalContainer}
        initialFocus={FOCUSED_DAY_SELECTOR}
        sideOffset={4}
      >
        <CalendarRenderer
          calendarOptions={calendarOptions}
          onYearSelect={onYearSelect}
          onMonthSelect={onMonthSelect}
          selectedDate={selectedDate}
          timezone={timezone}
        >
          {body => (
            <Calendar
              allowOnlyDatesList={allowOnlyDatesList}
              calendarBody={body}
              closeDatepicker={onCloseDatePicker}
              focusOnOpen={autoFocusCalendar}
              futureDatesDisabled={futureDatesDisabled}
              selectedDate={selectedDate}
              setSelectedDate={onDateSelect}
              timezone={timezone}
            />
          )}
        </CalendarRenderer>
      </PopoverContent>
    </Popover>
  );
};
