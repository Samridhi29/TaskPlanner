import { 
  startOfMonth, 
  endOfMonth, 
  eachDayOfInterval, 
  startOfWeek, 
  endOfWeek,
  isSameDay,
  isToday,
  format,
  differenceInDays,
  addDays
} from 'date-fns';
import type { CalendarDay } from '../types';

export function getCalendarDays(date: Date): CalendarDay[] {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 }); // Sunday
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });

  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  return days.map(day => ({
    date: day,
    isCurrentMonth: day >= monthStart && day <= monthEnd,
    isToday: isToday(day),
  }));
}

export function formatDate(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

export function formatDisplayDate(date: Date): string {
  return format(date, 'MMM d, yyyy');
}

export function isSameDayUtil(date1: Date, date2: Date): boolean {
  return isSameDay(date1, date2);
}

export function getDaysBetween(startDate: Date, endDate: Date): Date[] {
  const days: Date[] = [];
  const totalDays = differenceInDays(endDate, startDate) + 1;
  
  for (let i = 0; i < totalDays; i++) {
    days.push(addDays(startDate, i));
  }
  
  return days;
}

export function getTaskDuration(startDate: Date, endDate: Date): number {
  return differenceInDays(endDate, startDate) + 1;
}