import {
  ComponentProps,
  Dispatch,
  forwardRef,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
  SetStateAction,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { isSameDate, UseCalendarOptions } from '@h6s/calendar';
import { Dropdown } from '../Dropdown/Dropdown';
import {
  Body,
  CalendarRenderer,
  DateTimeRangePickerInput,
  DateTableCell,
  StyledDropdownItem,
} from './Common';
import { Container } from '../Container/Container';
import { Panel } from '../Panel/Panel';
import { Icon } from '../Icon/Icon';
import {
  DateRangeListItem,
  Meridiem,
  Timezone,
  areDatesWithinMaxRange,
  isDateRangeValid,
  isDateRangeWithinRange,
  shiftFromTimezone,
  shiftToTimezone,
} from './utils';
import { dayjs, Dayjs } from '@/utils/date';
import { Tabs } from '../Tabs/Tabs';
import { TextField } from '@/components/TextField';
import { ButtonGroup } from '../ButtonGroup/ButtonGroup';
import { Label } from '../Label/Label';
import { Text } from '../Text';
import { cn, cva } from '@/lib/cva';
import styles from './DateTimeRangePicker.module.css';

const calendarFullWidth = '258px';

const PredefinedCalendarContainer = ({
  className,
  children,
  gap,
  orientation,
  padding,
}: ComponentProps<typeof Panel>) => (
  <Panel
    gap={gap}
    orientation={orientation}
    padding={padding}
    className={cn(styles['predefined-calendar-container'], className)}
  >
    {children}
  </Panel>
);

const PredefinedTimesContainer = ({
  className,
  children,
  isResponsive,
  orientation,
  'data-testid': dataTestId,
}: ComponentProps<typeof Container> & { 'data-testid'?: string }) => (
  <Container
    isResponsive={isResponsive}
    orientation={orientation}
    data-testid={dataTestId}
    className={cn(styles['predefined-times-container'], className)}
  >
    {children}
  </Container>
);

type OpenDirection = 'left' | 'right';

const calendarRendererContainerVariants = cva(styles['calendar-renderer-container'], {
  variants: {
    openDirection: {
      left: styles['calendar-renderer-container_left'],
      right: styles['calendar-renderer-container_right'],
    },
  },
  defaultVariants: { openDirection: 'right' },
});

const CalendarRendererContainer = forwardRef<
  HTMLDivElement,
  { openDirection?: OpenDirection; children: ReactNode }
>(({ openDirection, children }, ref) => (
  <div
    ref={ref}
    className={calendarRendererContainerVariants({ openDirection })}
  >
    {children}
  </div>
));
CalendarRendererContainer.displayName = 'CalendarRendererContainer';

const NoOverflowDropdownContent = ({
  className,
  children,
  align,
  responsivePositioning,
}: {
  className?: string;
  children?: ReactNode;
  align?: 'start' | 'center' | 'end';
  responsivePositioning?: boolean;
}) => (
  <Dropdown.Content
    align={align}
    responsivePositioning={responsivePositioning}
    className={cn(styles['no-overflow-dropdown-content'], className)}
  >
    {children}
  </Dropdown.Content>
);

const StyledCalendarRenderer = ({
  className,
  children,
  calendarOptions,
  timezone,
}: ComponentProps<typeof CalendarRenderer>) => (
  <CalendarRenderer
    calendarOptions={calendarOptions}
    timezone={timezone}
    className={cn(styles['styled-calendar-renderer'], className)}
  >
    {children}
  </CalendarRenderer>
);

const BottomPaddingTabs = ({
  className,
  children,
  onValueChange,
  value,
}: ComponentProps<typeof Tabs>) => (
  <Tabs
    onValueChange={onValueChange}
    value={value}
    className={cn(styles['bottom-padding-tabs'], className)}
  >
    {children}
  </Tabs>
);

const StyledTriggerList = ({
  className,
  children,
}: ComponentProps<typeof Tabs.TriggersList>) => (
  <Tabs.TriggersList className={cn(styles['styled-trigger-list'], className)}>
    {children}
  </Tabs.TriggersList>
);

const ScrollableContainer = ({
  className,
  children,
  orientation,
}: ComponentProps<typeof Container>) => (
  <Container
    orientation={orientation}
    className={cn(styles['scrollable-container'], className)}
  >
    {children}
  </Container>
);

const TimeInputContainer = ({
  className,
  children,
  gap,
  padding,
  maxWidth,
  orientation,
  justifyContent,
}: ComponentProps<typeof Container>) => (
  <Container
    gap={gap}
    padding={padding}
    maxWidth={maxWidth}
    orientation={orientation}
    justifyContent={justifyContent}
    className={cn(styles['time-input-container'], className)}
  >
    {children}
  </Container>
);

const dateRangeTableCellVariants = cva(undefined, {
  variants: {
    showRangeIndicator: { true: styles['date-range-table-cell_indicator'] },
  },
});

const DateRangeTableCell = ({
  shouldShowRangeIndicator,
  className,
  children,
  isCurrentMonth,
  isDisabled,
  isSelected,
  isPresent,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: ComponentProps<typeof DateTableCell> & {
  shouldShowRangeIndicator?: boolean;
}) => (
  <DateTableCell
    isCurrentMonth={isCurrentMonth}
    isDisabled={isDisabled}
    isSelected={isSelected}
    isPresent={isPresent}
    onClick={onClick}
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
    className={cn(
      dateRangeTableCellVariants({ showRangeIndicator: shouldShowRangeIndicator }),
      className
    )}
  >
    {children}
  </DateTableCell>
);

type CalendarType = 'startDate' | 'endDate';

type SetSelectedDate = (selectedDate: Date, calendarType: CalendarType) => void;

type SetDate = (date: Date) => void;

interface GetClickedDayDateTimeArgs {
  day: Date;
  existingDate: Date | undefined;
  isFutureDisabled: boolean;
  shouldShowSeconds: boolean;
  timezone: Timezone;
}

/**
 * The date and time for a clicked calendar day: the time already set on that side,
 * or noon when that side has no date yet. Never later than now when future dates are disabled.
 */
const getClickedDayDateTime = ({
  day,
  existingDate,
  isFutureDisabled,
  shouldShowSeconds,
  timezone,
}: GetClickedDayDateTimeArgs): Date => {
  const dateTime = new Date(day);

  if (timezone === 'UTC') {
    dateTime.setUTCHours(
      existingDate?.getUTCHours() ?? 12,
      existingDate?.getUTCMinutes() ?? 0,
      existingDate?.getUTCSeconds() ?? 0,
      existingDate?.getUTCMilliseconds() ?? 0
    );
  } else {
    dateTime.setHours(
      existingDate?.getHours() ?? 12,
      existingDate?.getMinutes() ?? 0,
      existingDate?.getSeconds() ?? 0,
      existingDate?.getMilliseconds() ?? 0
    );
  }

  // Hidden seconds would put a start clamped later than an end clamped in the same shown minute
  const now = new Date();
  now.setSeconds(shouldShowSeconds ? now.getSeconds() : 0, 0);
  if (isFutureDisabled && dateTime > now) {
    return now;
  }

  return dateTime;
};

interface CalendarProps {
  calendarBody: Body;
  calendarType: CalendarType;
  futureDatesDisabled: boolean;
  futureStartDatesDisabled: boolean;
  maxRangeLength: number;
  setSelectedDate: SetSelectedDate;
  shouldShowSeconds: boolean;
  startDate?: Date;
  endDate?: Date;
  timezone: Timezone;
}

const Calendar = ({
  calendarBody,
  calendarType,
  futureDatesDisabled,
  futureStartDatesDisabled,
  maxRangeLength,
  setSelectedDate,
  shouldShowSeconds,
  startDate,
  endDate,
  timezone,
}: CalendarProps) => {
  const [hoveredDate, setHoveredDate] = useState<Date>();

  const today = shiftToTimezone(new Date(), timezone);
  const shiftedStart = startDate ? shiftToTimezone(startDate, timezone) : undefined;
  const shiftedEnd = endDate ? shiftToTimezone(endDate, timezone) : undefined;

  const handleMouseOut = (): void => {
    setHoveredDate(undefined);
  };

  return calendarBody.value.map(({ key: weekKey, value: week }) => {
    return (
      <tr key={weekKey}>
        {week.map(({ date, isCurrentMonth, key: dayKey, value: fullDate }) => {
          const isSelected =
            (shiftedStart && isSameDate(shiftedStart, fullDate)) ||
            (shiftedEnd && isSameDate(shiftedEnd, fullDate));

          const isCurrentDate = isSameDate(today, fullDate);
          const isBetweenStartAndEndDates = Boolean(
            shiftedStart && shiftedEnd && fullDate > shiftedStart && fullDate < shiftedEnd
          );

          let isDisabled = false;
          if (futureDatesDisabled && fullDate > today) {
            isDisabled = true;
          }

          if (
            futureStartDatesDisabled &&
            calendarType === 'startDate' &&
            fullDate > today
          ) {
            isDisabled = true;
          }

          if (
            maxRangeLength > 1 &&
            shiftedStart &&
            !areDatesWithinMaxRange(shiftedStart, fullDate, maxRangeLength)
          ) {
            isDisabled = true;
          }

          // start date is selected, end date is not; disable anything before start date
          if (
            calendarType === 'endDate' &&
            !shiftedEnd &&
            shiftedStart &&
            shiftedStart > fullDate &&
            !isSameDate(shiftedStart, fullDate)
          ) {
            isDisabled = true;
          }

          // start date isn't selected, but end date is; disable anything after end date
          if (
            calendarType === 'startDate' &&
            !shiftedStart &&
            shiftedEnd &&
            fullDate > shiftedEnd
          ) {
            isDisabled = true;
          }

          const startDateSelectedAndIsSelectingEndDate =
            calendarType === 'endDate' &&
            !shiftedEnd &&
            Boolean(
              shiftedStart &&
              hoveredDate &&
              fullDate > shiftedStart &&
              fullDate < hoveredDate
            );

          const endDateSelectedAndIsSelectingStartDate =
            calendarType === 'startDate' &&
            !shiftedStart &&
            Boolean(
              shiftedEnd && hoveredDate && fullDate < shiftedEnd && fullDate > hoveredDate
            );

          const shouldShowRangeIndicator =
            startDateSelectedAndIsSelectingEndDate ||
            endDateSelectedAndIsSelectingStartDate;

          const handleMouseEnter = () => {
            setHoveredDate(fullDate);
          };

          const handleClick = () => {
            if (isDisabled) {
              return false;
            }

            const clickedDate = getClickedDayDateTime({
              day: shiftFromTimezone(fullDate, timezone),
              existingDate: calendarType === 'startDate' ? startDate : endDate,
              isFutureDisabled:
                futureDatesDisabled ||
                (futureStartDatesDisabled && calendarType === 'startDate'),
              shouldShowSeconds,
              timezone,
            });

            setSelectedDate(clickedDate, calendarType);
          };

          return (
            <DateRangeTableCell
              shouldShowRangeIndicator={
                shouldShowRangeIndicator || isBetweenStartAndEndDates
              }
              isCurrentMonth={isCurrentMonth}
              isDisabled={isDisabled}
              isSelected={Boolean(isSelected)}
              isPresent={isCurrentDate}
              key={dayKey}
              onClick={handleClick}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseOut}
            >
              {date}
            </DateRangeTableCell>
          );
        })}
      </tr>
    );
  });
};

interface PredefinedTimesProps {
  onSelectDateRange: (
    startDate: Date,
    endDate: Date,
    predefinedDateLabel?: string
  ) => void;
  predefinedTimesList: readonly DateRangeListItem[];
  selectedEndDate: Date | undefined;
  selectedStartDate: Date | undefined;
  setEndDate: Dispatch<SetStateAction<Date | undefined>>;
  setStartDate: Dispatch<SetStateAction<Date | undefined>>;
  shouldShowCustomRange: boolean;
  showCustomDateRange: Dispatch<SetStateAction<boolean>>;
  timezone: Timezone;
}

const PredefinedTimes = ({
  onSelectDateRange,
  predefinedTimesList,
  selectedEndDate,
  selectedStartDate,
  setEndDate,
  setStartDate,
  shouldShowCustomRange,
  showCustomDateRange,
  timezone,
}: PredefinedTimesProps) => {
  const handleCustomTimePeriodClick = (event: MouseEvent) => {
    event.preventDefault();
    showCustomDateRange(!shouldShowCustomRange);
  };

  return (
    <PredefinedTimesContainer
      data-testid="predefined-times-list"
      isResponsive={false}
      orientation="vertical"
    >
      <ScrollableContainer orientation="vertical">
        {predefinedTimesList.map(({ dateRange, label }) => {
          const { startDate, endDate } = dateRange;

          const handleItemClick = () => {
            setStartDate(startDate);
            setEndDate(endDate);
            onSelectDateRange(startDate, endDate, label);
          };

          const selectedRange =
            selectedStartDate && selectedEndDate
              ? { startDate: selectedStartDate, endDate: selectedEndDate }
              : undefined;

          const rangeIsSelected =
            selectedRange !== undefined &&
            isDateRangeWithinRange(selectedRange, dateRange, timezone);

          return (
            <StyledDropdownItem
              data-testid={`predefined-date-${startDate.getTime()}`}
              key={startDate.toISOString()}
              onClick={handleItemClick}
            >
              <Container
                data-selected={rangeIsSelected}
                data-testid={label}
                justifyContent="space-between"
                orientation="horizontal"
              >
                {label}
                {rangeIsSelected && <Icon name="check" />}
              </Container>
            </StyledDropdownItem>
          );
        })}
      </ScrollableContainer>
      <StyledDropdownItem onClick={handleCustomTimePeriodClick}>
        <Container
          justifyContent="space-between"
          orientation="horizontal"
        >
          Custom time period <Icon name="chevron-right" />
        </Container>
      </StyledDropdownItem>
    </PredefinedTimesContainer>
  );
};

const parseTimeString = (
  timeString: string
): { isValid: boolean; parsedDate?: Dayjs } => {
  if (!validTimeRegex.test(timeString)) {
    return { isValid: false };
  }

  const [hours, minutes, seconds] = timeString.split(':');

  const hoursAsNumber = parseInt(hours, 10);
  if (Number.isNaN(hoursAsNumber)) {
    return { isValid: false };
  }

  if (hoursAsNumber > 23 || hoursAsNumber < 0) {
    return { isValid: false };
  }

  let parsedDate;
  if (!minutes) {
    parsedDate = dayjs(hours, 'h');
  } else {
    const minutesAsNumber = parseInt(minutes, 10);
    if (Number.isNaN(minutesAsNumber)) {
      return { isValid: false };
    }

    if (minutesAsNumber > 59 || minutesAsNumber < 0) {
      return { isValid: false };
    }

    if (!seconds) {
      parsedDate = dayjs(`${hours}:${minutes}`, 'h:mm');
    } else {
      const secondsAsNumber = parseInt(seconds, 10);

      if (Number.isNaN(secondsAsNumber)) {
        return { isValid: false };
      }

      if (secondsAsNumber > 59 || secondsAsNumber < 0) {
        return { isValid: false };
      }

      parsedDate = dayjs(`${hours}:${minutes}:${seconds}`, 'h:mm:ss');
    }
  }

  if (!parsedDate.isValid()) {
    return { isValid: false };
  }

  return { isValid: true, parsedDate };
};

const validTimeRegex = /^\d{1,2}(:\d{1,2}(:\d{1,2})?)?$/;

interface DoesTimeStringShowDateArgs {
  date: Dayjs;
  shouldShowSeconds: boolean;
  timeString: string;
}

// 00 and 13–23 exist only on the 24-hour clock; other hours are read with the am/pm toggle
const isTwentyFourHourOnly = (timeString: string, hour: number): boolean => {
  return hour > 12 || timeString.trim().split(':')[0] === '00';
};

const doesTimeStringShowDate = ({
  date,
  shouldShowSeconds,
  timeString,
}: DoesTimeStringShowDateArgs): boolean => {
  const { isValid, parsedDate } = parseTimeString(timeString.trim());
  if (!isValid || !parsedDate) {
    return false;
  }

  const hour = parsedDate.hour();
  const doesHourMatch = isTwentyFourHourOnly(timeString, hour)
    ? hour === date.hour()
    : hour % 12 === date.hour() % 12;

  return (
    doesHourMatch &&
    parsedDate.minute() === date.minute() &&
    (!shouldShowSeconds || parsedDate.second() === date.second())
  );
};

interface TimeInputProps {
  date: Date | undefined;
  setDate: (date: Date) => void;
  shouldShowSeconds: boolean;
  timezone: Timezone;
}

const TimeInput = ({ date, setDate, shouldShowSeconds, timezone }: TimeInputProps) => {
  let dayjsDate = timezone === 'UTC' ? dayjs.utc(date) : dayjs(date);

  if (!date) {
    dayjsDate = dayjsDate.hour(12).minute(0);
  }

  const formattedDate = shouldShowSeconds
    ? dayjsDate.format('hh:mm:ss')
    : dayjsDate.format('hh:mm');
  const [timeString, setTimeString] = useState<string>(formattedDate);
  const [dateIsValid, setDateIsValid] = useState<boolean>(true);
  const [meridiem, setMeridiem] = useState<Meridiem>();
  const isEnabled = Boolean(date);

  useEffect(() => {
    if (date) {
      setMeridiem(dayjsDate.format('a') as Meridiem);
    }
  }, [date, dayjsDate]);

  // Rewriting the text would move the caret while the user types. The date can differ from the
  // text after an edit, e.g. a nonexistent 02:30 on a DST day becomes 03:30, so own edits are kept.
  // Keyed on the timestamp: a parent may pass a new Date for the same time on every render.
  const typedTimeRef = useRef<number | undefined>(undefined);
  const dateTime = date?.getTime();
  useEffect(() => {
    if (dateTime === undefined || dateTime === typedTimeRef.current) {
      return;
    }

    typedTimeRef.current = undefined;
    const zonedDate = timezone === 'UTC' ? dayjs.utc(dateTime) : dayjs(dateTime);
    setTimeString(currentTimeString => {
      return doesTimeStringShowDate({
        date: zonedDate,
        shouldShowSeconds,
        timeString: currentTimeString,
      })
        ? currentTimeString
        : formattedDate;
    });
    setDateIsValid(true);
  }, [dateTime, formattedDate, shouldShowSeconds, timezone]);

  const handleTimeChange = useCallback(
    (newTimeString: string) => {
      setTimeString(newTimeString);

      if (!date) {
        return;
      }

      const trimmedTime = newTimeString.trim();
      if (!trimmedTime) {
        return;
      }

      const { isValid, parsedDate } = parseTimeString(trimmedTime);

      if (!isValid) {
        setDateIsValid(false);
        return;
      }

      if (!parsedDate) {
        setDateIsValid(false);
        return;
      }

      setDateIsValid(true);

      const parsedHour = parsedDate.hour();
      // On the 12-hour clock, 12 am is midnight
      const hour = isTwentyFourHourOnly(trimmedTime, parsedHour)
        ? parsedHour
        : (parsedHour % 12) + (meridiem === 'pm' ? 12 : 0);

      const newDate = shouldShowSeconds
        ? dayjsDate
            .hour(hour)
            .minute(parsedDate.minute())
            .second(parsedDate.second())
            .toDate()
        : dayjsDate.hour(hour).minute(parsedDate.minute()).toDate();

      typedTimeRef.current = newDate.getTime();
      setDate(newDate);
    },
    [date, dayjsDate, meridiem, setDate, shouldShowSeconds]
  );

  const handleMeridiemChange = useCallback(
    (newMeridiem: string) => {
      setMeridiem(newMeridiem as Meridiem);

      if (newMeridiem === 'pm' && dayjsDate.hour() < 12) {
        const newDate = dayjsDate.hour(dayjsDate.hour() + 12).toDate();

        setDate(newDate);

        return;
      }

      if (newMeridiem === 'am' && dayjsDate.hour() >= 12) {
        const newDate = dayjsDate.hour(dayjsDate.hour() - 12).toDate();

        setDate(newDate);

        return;
      }
    },
    [dayjsDate, setDate]
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter') {
        handleTimeChange(timeString);
      }
    },
    [handleTimeChange, timeString]
  );

  return (
    <TimeInputContainer
      gap="sm"
      padding="xs"
      maxWidth={`${calendarFullWidth}`}
      orientation="horizontal"
      justifyContent="end"
    >
      <Container maxWidth="8%">
        <Label htmlFor="date-time-picker-time-input">Time</Label>
      </Container>
      <Container
        justifyContent="space-evenly"
        orientation="horizontal"
        maxWidth="85%"
      >
        <Container
          maxWidth="45%"
          orientation="horizontal"
        >
          <TextField
            data-testid="date-time-picker-time-input"
            disabled={!isEnabled}
            error={dateIsValid ? null : true}
            id="date-time-picker-time-input"
            onChange={handleTimeChange}
            onKeyDown={handleKeyDown}
            value={timeString}
          />
        </Container>
        <Container maxWidth="45%">
          <ButtonGroup
            onClick={handleMeridiemChange}
            options={[
              {
                label: 'am',
                value: 'am',
              },
              {
                label: 'pm',
                value: 'pm',
              },
            ]}
            selected={meridiem}
            type="default"
          />
        </Container>
      </Container>
    </TimeInputContainer>
  );
};

export type Tab = 'startDate' | 'endDate';

interface TabbedCalendarProps {
  defaultActiveTab?: Tab;
  endDate: Date | undefined;
  futureDatesDisabled: boolean;
  futureStartDatesDisabled: boolean;
  maxRangeLength: number;
  setEndDate: SetDate;
  setSelectedDate: SetSelectedDate;
  setStartDate: SetDate;
  shouldShowSeconds: boolean;
  startDate: Date | undefined;
  timezone: Timezone;
}

const TabbedCalendar = ({
  defaultActiveTab = 'startDate',
  endDate,
  futureDatesDisabled,
  futureStartDatesDisabled,
  maxRangeLength,
  setEndDate,
  setSelectedDate,
  setStartDate,
  shouldShowSeconds,
  startDate,
  timezone,
}: TabbedCalendarProps) => {
  const [activeTab, setActiveTab] = useState<Tab>(defaultActiveTab);

  useEffect(() => {
    setActiveTab(defaultActiveTab);
  }, [defaultActiveTab]);

  const handleTabChange = useCallback((newTab: string) => {
    setActiveTab(newTab as Tab);
  }, []);

  const handleSetStartDate = useCallback(
    (startDate: Date) => {
      setStartDate(startDate);

      setSelectedDate(startDate, 'startDate');
    },
    [setSelectedDate, setStartDate]
  );

  const handleSetEndDate = useCallback(
    (endDate: Date) => {
      setEndDate(endDate);

      setSelectedDate(endDate, 'endDate');
    },
    [setEndDate, setSelectedDate]
  );

  const startDateCalendarOptions: UseCalendarOptions = {};
  const endDateCalendarOptions: UseCalendarOptions = {};

  // If a start date is selected, open the calendar to that date
  if (startDate) {
    startDateCalendarOptions.defaultDate = startDate;
  }

  // If an end date is selected, open the calendar to that date
  if (endDate) {
    endDateCalendarOptions.defaultDate = endDate;
  }

  const startDateIsAfterEndDate =
    startDate && endDate && !isDateRangeValid({ startDate, endDate });

  return (
    <BottomPaddingTabs
      onValueChange={handleTabChange}
      value={activeTab}
    >
      <StyledTriggerList>
        <Tabs.Trigger
          value="startDate"
          data-testid="tabbed-calendar-trigger-start"
        >
          Start date
        </Tabs.Trigger>
        <Tabs.Trigger
          value="endDate"
          data-testid="tabbed-calendar-trigger-end"
        >
          End date
        </Tabs.Trigger>
      </StyledTriggerList>
      <Tabs.Content value="startDate">
        <StyledCalendarRenderer
          calendarOptions={startDateCalendarOptions}
          timezone={timezone}
        >
          {(body: Body) => (
            <Calendar
              calendarBody={body}
              calendarType="startDate"
              endDate={endDate}
              futureDatesDisabled={futureDatesDisabled}
              futureStartDatesDisabled={futureStartDatesDisabled}
              maxRangeLength={maxRangeLength}
              setSelectedDate={setSelectedDate}
              shouldShowSeconds={shouldShowSeconds}
              startDate={startDate}
              timezone={timezone}
            />
          )}
        </StyledCalendarRenderer>
        <TimeInput
          date={startDate}
          setDate={handleSetStartDate}
          shouldShowSeconds={shouldShowSeconds}
          timezone={timezone}
        />
      </Tabs.Content>
      <Tabs.Content value="endDate">
        <StyledCalendarRenderer
          calendarOptions={endDateCalendarOptions}
          timezone={timezone}
        >
          {(body: Body) => (
            <Calendar
              calendarBody={body}
              calendarType="endDate"
              endDate={endDate}
              futureDatesDisabled={futureDatesDisabled}
              futureStartDatesDisabled={futureStartDatesDisabled}
              maxRangeLength={maxRangeLength}
              setSelectedDate={setSelectedDate}
              shouldShowSeconds={shouldShowSeconds}
              startDate={startDate}
              timezone={timezone}
            />
          )}
        </StyledCalendarRenderer>
        <TimeInput
          date={endDate}
          setDate={handleSetEndDate}
          shouldShowSeconds={shouldShowSeconds}
          timezone={timezone}
        />
      </Tabs.Content>
      {startDateIsAfterEndDate && (
        <Text
          align="center"
          color="danger"
          fillWidth
        >
          End date and time must be after start
        </Text>
      )}
    </BottomPaddingTabs>
  );
};

export interface DateTimeRangePickerProps {
  closeOnDateRangeSelected?: boolean;
  'data-testid'?: string;
  defaultActiveTab?: Tab;
  disabled?: boolean;
  endDate?: Date;
  futureDatesDisabled?: boolean;
  futureStartDatesDisabled?: boolean;
  onSelectDateRange: (
    startDate: Date,
    endDate: Date,
    predefinedDateLabel?: string
  ) => void;
  openDirection?: OpenDirection;
  placeholder?: string;
  predefinedTimesList?: readonly DateRangeListItem[];
  maxRangeLength?: number;
  responsivePositioning?: boolean;
  shouldFireIfInvalid?: boolean;
  shouldShowSeconds?: boolean;
  startDate?: Date;
  timezone?: Timezone;
}

export const DateTimeRangePicker = ({
  closeOnDateRangeSelected = false,
  'data-testid': dataTestId,
  defaultActiveTab,
  disabled = false,
  endDate,
  futureDatesDisabled = false,
  futureStartDatesDisabled = false,
  maxRangeLength = -1,
  onSelectDateRange,
  openDirection = 'right',
  placeholder = 'start date – end date',
  predefinedTimesList,
  responsivePositioning = true,
  shouldFireIfInvalid = true,
  shouldShowSeconds,
  startDate,
  timezone = 'system',
}: DateTimeRangePickerProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedStartDate, setSelectedStartDate] = useState<Date>();
  const [selectedEndDate, setSelectedEndDate] = useState<Date>();
  const [shouldShowCustomRange, setShouldShowCustomRange] = useState<boolean>(false);
  const [calendarOpenDirection, setCalendarOpenDirection] =
    useState<OpenDirection>(openDirection);
  const calendarContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (startDate) {
      setSelectedStartDate(startDate);
    }
  }, [startDate]);

  useEffect(() => {
    if (endDate) {
      setSelectedEndDate(endDate);
    }
  }, [endDate]);

  useLayoutEffect(() => {
    if (shouldShowCustomRange && calendarContainerRef.current) {
      const rect = calendarContainerRef.current.getBoundingClientRect();

      if (rect.right > window.innerWidth) {
        setCalendarOpenDirection('left');
      }
    }
  }, [shouldShowCustomRange]);

  const closeDatePicker = useCallback((): void => {
    setIsOpen(false);
    setShouldShowCustomRange(false);
    setCalendarOpenDirection('right');
  }, []);

  const handleOpenChange = useCallback((isOpen: boolean): void => {
    setIsOpen(isOpen);

    if (!isOpen) {
      setShouldShowCustomRange(false);
      setCalendarOpenDirection('right');
    }
  }, []);

  const handleSelectDate = useCallback(
    (selectedDate: Date, calendarType: CalendarType): void => {
      if (calendarType === 'startDate') {
        setSelectedStartDate(selectedDate);

        if (selectedEndDate) {
          if (
            !shouldFireIfInvalid &&
            !isDateRangeValid({ startDate: selectedDate, endDate: selectedEndDate })
          ) {
            return;
          }

          onSelectDateRange(selectedDate, selectedEndDate);

          if (closeOnDateRangeSelected) {
            closeDatePicker();
          }
        }
      }

      if (calendarType === 'endDate') {
        setSelectedEndDate(selectedDate);

        if (selectedStartDate) {
          if (
            !shouldFireIfInvalid &&
            !isDateRangeValid({ startDate: selectedStartDate, endDate: selectedDate })
          ) {
            return;
          }

          onSelectDateRange(selectedStartDate, selectedDate);

          if (closeOnDateRangeSelected) {
            closeDatePicker();
          }
        }
      }
    },
    [
      closeDatePicker,
      closeOnDateRangeSelected,
      onSelectDateRange,
      selectedEndDate,
      selectedStartDate,
      shouldFireIfInvalid,
    ]
  );

  const onTriggerKeyDown = useCallback((e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsOpen(true);
    }
  }, []);

  const shouldShowPredefinedTimes =
    predefinedTimesList !== undefined && predefinedTimesList.length > 0;

  return (
    <Dropdown
      onOpenChange={handleOpenChange}
      open={isOpen}
    >
      <Dropdown.Trigger
        data-testid={dataTestId}
        disabled={disabled}
        onKeyDown={onTriggerKeyDown}
      >
        <DateTimeRangePickerInput
          disabled={disabled}
          isActive={isOpen}
          placeholder={placeholder}
          selectedEndDate={selectedEndDate}
          selectedStartDate={selectedStartDate}
          shouldShowSeconds={shouldShowSeconds}
          timezone={timezone}
        />
      </Dropdown.Trigger>
      <NoOverflowDropdownContent
        align="start"
        responsivePositioning={responsivePositioning}
      >
        <Container orientation="horizontal">
          {shouldShowPredefinedTimes ? (
            <PredefinedCalendarContainer
              gap="none"
              orientation="horizontal"
              padding="none"
            >
              <PredefinedTimes
                onSelectDateRange={onSelectDateRange}
                predefinedTimesList={predefinedTimesList}
                selectedEndDate={selectedEndDate}
                selectedStartDate={selectedStartDate}
                setEndDate={setSelectedEndDate}
                setStartDate={setSelectedStartDate}
                shouldShowCustomRange={shouldShowCustomRange}
                showCustomDateRange={setShouldShowCustomRange}
                timezone={timezone}
              />

              {shouldShowCustomRange && (
                <CalendarRendererContainer
                  openDirection={calendarOpenDirection}
                  ref={calendarContainerRef}
                >
                  <TabbedCalendar
                    defaultActiveTab={defaultActiveTab}
                    endDate={selectedEndDate}
                    futureDatesDisabled={futureDatesDisabled}
                    futureStartDatesDisabled={futureStartDatesDisabled}
                    maxRangeLength={maxRangeLength}
                    setEndDate={setSelectedEndDate}
                    setSelectedDate={handleSelectDate}
                    setStartDate={setSelectedStartDate}
                    shouldShowSeconds={Boolean(shouldShowSeconds)}
                    startDate={selectedStartDate}
                    timezone={timezone}
                  />
                </CalendarRendererContainer>
              )}
            </PredefinedCalendarContainer>
          ) : (
            <>
              <TabbedCalendar
                defaultActiveTab={defaultActiveTab}
                endDate={selectedEndDate}
                futureDatesDisabled={futureDatesDisabled}
                futureStartDatesDisabled={futureStartDatesDisabled}
                maxRangeLength={maxRangeLength}
                setEndDate={setSelectedEndDate}
                setSelectedDate={handleSelectDate}
                setStartDate={setSelectedStartDate}
                shouldShowSeconds={Boolean(shouldShowSeconds)}
                startDate={selectedStartDate}
                timezone={timezone}
              />
            </>
          )}
        </Container>
      </NoOverflowDropdownContent>
    </Dropdown>
  );
};
