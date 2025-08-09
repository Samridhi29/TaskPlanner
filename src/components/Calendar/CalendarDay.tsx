import { format } from 'date-fns';
import type { CalendarDay as CalendarDayType } from '../../types';
import { getTasksForDay } from '../../utils/taskUtils';
import { useTaskContext } from '../../context/TaskContext';
import { DraggableTask } from '../DragDrop/DraggableTask';
import { DroppableDay } from '../DragDrop/DroppableDay';

interface CalendarDayProps {
  day: CalendarDayType;
  onDayClick: (date: Date) => void;
  onDayMouseDown: (date: Date) => void;
  onDayMouseEnter: (date: Date) => void;
  onDayMouseUp: (date: Date) => void;
  isSelected?: boolean;
  onTaskEdit?: (task: any) => void;
  onTaskResize?: (task: any, newStartDate: Date, newEndDate: Date) => void;
}

export function CalendarDay({ 
  day, 
  onDayClick, 
  onDayMouseDown, 
  onDayMouseEnter, 
  onDayMouseUp,
  isSelected = false,
  onTaskEdit,
  onTaskResize
}: CalendarDayProps) {
  const { getFilteredTasks } = useTaskContext();
  const tasks = getTasksForDay(getFilteredTasks(), day.date);

  return (
    <DroppableDay date={day.date}>
      <div
        className={`calendar-day ${!day.isCurrentMonth ? 'other-month' : ''} ${
          day.isToday ? 'today' : ''
        } ${isSelected ? 'selected' : ''}`}
        onClick={() => onDayClick(day.date)}
        onMouseDown={() => onDayMouseDown(day.date)}
        onMouseEnter={() => onDayMouseEnter(day.date)}
        onMouseUp={() => onDayMouseUp(day.date)}
      >
        <div className="day-number">
          {format(day.date, 'd')}
        </div>
        <div className="tasks-container">
          {tasks.map(task => (
            <DraggableTask
              key={`${task.id}-${format(day.date, 'yyyy-MM-dd')}`}
              task={task}
              date={day.date}
              onTaskEdit={onTaskEdit}
              onTaskResize={onTaskResize}
            />
          ))}
        </div>
      </div>
    </DroppableDay>
  );
}