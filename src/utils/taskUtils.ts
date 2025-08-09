import type { Task, TaskCategory } from '../types';
import { isSameDayUtil, getDaysBetween } from './dateUtils';

export function getTasksForDay(tasks: Task[], date: Date): Task[] {
  return tasks.filter(task => {
    const taskDays = getDaysBetween(task.startDate, task.endDate);
    return taskDays.some(day => isSameDayUtil(day, date));
  });
}

export function getTaskPosition(task: Task, date: Date): {
  isStart: boolean;
  isEnd: boolean;
  isMiddle: boolean;
  position: number;
  total: number;
} {
  const taskDays = getDaysBetween(task.startDate, task.endDate);
  const dayIndex = taskDays.findIndex(day => isSameDayUtil(day, date));
  
  return {
    isStart: dayIndex === 0,
    isEnd: dayIndex === taskDays.length - 1,
    isMiddle: dayIndex > 0 && dayIndex < taskDays.length - 1,
    position: dayIndex,
    total: taskDays.length,
  };
}

export function getCategoryColor(category: TaskCategory): string {
  switch (category) {
    case 'To Do':
      return '#ef4444'; // red
    case 'In Progress':
      return '#3b82f6'; // blue
    case 'Review':
      return '#f59e0b'; // amber
    case 'Completed':
      return '#10b981'; // green
    default:
      return '#6b7280'; // gray
  }
}

export function getCategoryBgColor(category: TaskCategory): string {
  switch (category) {
    case 'To Do':
      return '#fef2f2'; // red-50
    case 'In Progress':
      return '#eff6ff'; // blue-50
    case 'Review':
      return '#fffbeb'; // amber-50
    case 'Completed':
      return '#f0fdf4'; // green-50
    default:
      return '#f9fafb'; // gray-50
  }
}

export function isTaskOverlapping(task1: Task, task2: Task): boolean {
  return !(task1.endDate < task2.startDate || task2.endDate < task1.startDate);
}

export function sortTasksByStartDate(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => a.startDate.getTime() - b.startDate.getTime());
}