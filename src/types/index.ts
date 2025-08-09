export type TaskCategory = 'To Do' | 'In Progress' | 'Review' | 'Completed';

export interface Task {
  id: string;
  title: string;
  category: TaskCategory;
  startDate: Date;
  endDate: Date;
  createdAt: Date;
}

export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
}

export interface TaskFilters {
  categories: TaskCategory[];
  timeRange: 'all' | '1week' | '2weeks' | '3weeks';
  searchQuery: string;
}

export interface DragState {
  isDragging: boolean;
  dragType: 'create' | 'move' | 'resize-start' | 'resize-end' | null;
  selectedDays: Date[];
  draggedTask: Task | null;
}