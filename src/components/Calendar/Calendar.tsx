import { useState, useCallback } from 'react';
import { format } from 'date-fns';
import { DndContext, DragOverlay } from '@dnd-kit/core';
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core';
import { CalendarDay } from './CalendarDay';
import { getCalendarDays, isSameDayUtil } from '../../utils/dateUtils';
import { useTaskContext } from '../../context/TaskContext';
import { getTaskDuration } from '../../utils/dateUtils';
import './Calendar.css';

interface CalendarProps {
  currentDate: Date;
  onDragSelection: (startDate: Date, endDate: Date) => void;
}

export function Calendar({ currentDate, onDragSelection }: CalendarProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<Date | null>(null);
  const [selectedDays, setSelectedDays] = useState<Date[]>([]);
  const [activeDragTask, setActiveDragTask] = useState<any>(null);

  const { updateTask } = useTaskContext();
  const calendarDays = getCalendarDays(currentDate);

  const handleTaskResize = (task: any, newStartDate: Date, newEndDate: Date) => {
    updateTask({
      ...task,
      startDate: newStartDate,
      endDate: newEndDate,
    });
  };

  const handleMouseDown = useCallback((date: Date) => {
    setIsDragging(true);
    setDragStart(date);
    setSelectedDays([date]);
  }, []);

  const handleMouseEnter = useCallback((date: Date) => {
    if (isDragging && dragStart) {
      const start = dragStart;
      const end = date;
      
      // Ensure start is before end
      const actualStart = start <= end ? start : end;
      const actualEnd = start <= end ? end : start;
      
      // Get all days between start and end
      const days: Date[] = [];
      const current = new Date(actualStart);
      
      while (current <= actualEnd) {
        days.push(new Date(current));
        current.setDate(current.getDate() + 1);
      }
      
      setSelectedDays(days);
    }
  }, [isDragging, dragStart]);

  const handleMouseUp = useCallback((_date: Date) => {
    if (isDragging && dragStart && selectedDays.length > 0) {
      const sortedDays = [...selectedDays].sort((a, b) => a.getTime() - b.getTime());
      onDragSelection(sortedDays[0], sortedDays[sortedDays.length - 1]);
    }
    
    setIsDragging(false);
    setDragStart(null);
    setSelectedDays([]);
  }, [isDragging, dragStart, selectedDays, onDragSelection]);

  const handleDayClick = useCallback((_date: Date) => {
    if (!isDragging) {
      // Single day selection - will be handled by drag end
    }
  }, [isDragging]);

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    if (active.data.current?.type === 'task') {
      setActiveDragTask(active.data.current.task);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveDragTask(null);

    if (!over || !active.data.current) return;

    const activeTask = active.data.current.task;
    const originalDate = active.data.current.originalDate;
    const targetDate = over.data.current?.date;

    if (!targetDate || !activeTask) return;

    // Calculate the difference in days
    const daysDifference = Math.floor(
      (targetDate.getTime() - originalDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (daysDifference === 0) return; // No movement

    // Calculate new start and end dates
    const taskDuration = getTaskDuration(activeTask.startDate, activeTask.endDate);
    const newStartDate = new Date(activeTask.startDate);
    newStartDate.setDate(newStartDate.getDate() + daysDifference);
    
    const newEndDate = new Date(newStartDate);
    newEndDate.setDate(newEndDate.getDate() + taskDuration - 1);

    // Update the task
    updateTask({
      ...activeTask,
      startDate: newStartDate,
      endDate: newEndDate,
    });
  };

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="calendar" onMouseLeave={() => {
        if (isDragging) {
          setIsDragging(false);
          setDragStart(null);
          setSelectedDays([]);
        }
      }}>
        <div className="calendar-header">
          <h2 className="calendar-title">
            {format(currentDate, 'MMMM yyyy')}
          </h2>
        </div>
        
        <div className="calendar-grid">
          <div className="weekdays">
            {weekDays.map(day => (
              <div key={day} className="weekday">
                {day}
              </div>
            ))}
          </div>
          
          <div className="days-grid">
            {calendarDays.map((day, index) => (
              <CalendarDay
                key={index}
                day={day}
                onDayClick={handleDayClick}
                onDayMouseDown={handleMouseDown}
                onDayMouseEnter={handleMouseEnter}
                onDayMouseUp={handleMouseUp}
                isSelected={selectedDays.some(selectedDay => 
                  isSameDayUtil(selectedDay, day.date)
                )}
                onTaskResize={handleTaskResize}
              />
            ))}
          </div>
        </div>
      </div>
      
      <DragOverlay>
        {activeDragTask ? (
          <div className="drag-overlay-task">
            {activeDragTask.title}
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}