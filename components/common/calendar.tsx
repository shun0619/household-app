"use client";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import enLocale from "@fullcalendar/core/locales/en-gb";
import { DatesSetArg, EventContentArg } from "@fullcalendar/core/index.js";
// @ts-ignore: CSS side-effect import declaration handled externally
import "../../app/calendar.css";
import {
  Balance,
  CalendarContent,
  Transaction,
  TransactionWithCategory,
} from "@/app/types";
import { calculateDailyBalances } from "@/app/utils/financialCalculations";
import { formatCurrency } from "@/app/utils/formatting";
import interactionPlugin from "@fullcalendar/interaction";
import { DateClickArg } from "@fullcalendar/interaction";
import { useTheme } from "@mui/material";
import { isSameDay, isSameMonth } from "date-fns";

interface CalendarProps {
  monthlyTransactions: Transaction[];
  setCurrentMonth: (date: Date) => void;
  setCurrentDay: (date: string) => void;
  currentDay: string;
  today: string;
  setIsFormOpen: (open: boolean) => void;
  setSelectedTransaction: (transaction: TransactionWithCategory | null) => void;
}

const Calendar = ({
  monthlyTransactions,
  setCurrentMonth,
  setCurrentDay,
  currentDay,
  today,
  setIsFormOpen,
  setSelectedTransaction,
}: CalendarProps) => {
  // 日付ごとの収支を計算
  const dailyBalances = calculateDailyBalances(monthlyTransactions);

  const theme = useTheme();
  // FullCalendar用のイベントを生成する関数
  const createCalendarEvents = (
    dailyBalances: Record<string, Balance>
  ): CalendarContent[] => {
    return Object.keys(dailyBalances).map((date) => {
      const { income, expense, balance } = dailyBalances[date];
      return {
        start: date,
        income: formatCurrency(income),
        expense: formatCurrency(expense),
        balance: formatCurrency(balance),
      };
    });
  };

  const bgEvent = {
    start: currentDay,
    display: "background",
    backgroundColor: theme.palette.incomeColor.light,
  };

  const events = createCalendarEvents(dailyBalances);

  const renderEventContent = (evetInfo: EventContentArg) => {
    return (
      <div>
        <div className="money" id="event-income">
          {evetInfo.event.extendedProps.income}
        </div>
        <div className="money" id="event-expense">
          {evetInfo.event.extendedProps.expense}
        </div>
        <div className="money" id="event-balance">
          {evetInfo.event.extendedProps.balance}
        </div>
      </div>
    );
  };

  const handleDateSet = (datesetInfo: DatesSetArg) => {
    const currentMonth = datesetInfo.view.currentStart;
    setCurrentMonth(currentMonth);

    if (isSameMonth(today, currentMonth)) {
      setCurrentDay(today);
    }
  };

  const handleDateClick = (clickInfo: DateClickArg) => {
    setCurrentDay(clickInfo.dateStr);
    setIsFormOpen(false);
    setSelectedTransaction(null);
    if (isSameDay(currentDay, clickInfo.dateStr)) setIsFormOpen(true);
  };

  return (
    <FullCalendar
      locale={enLocale}
      plugins={[dayGridPlugin, interactionPlugin]}
      initialView="dayGridMonth"
      events={[...events, bgEvent]}
      eventContent={renderEventContent}
      datesSet={handleDateSet}
      dateClick={handleDateClick}
    />
  );
};

export default Calendar;
