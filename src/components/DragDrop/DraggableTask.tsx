import { useDraggable } from '@dnd-kit/core';
import type { Task } from '../../types';
import { getCategoryColor, getTaskPosition } from '../../utils/taskUtils';

interface DraggableTaskProps {
  task: Task;
  date: Date;
  onTaskEdit?: (task: Task) => void;
  onTaskResize?: (task: Task, newStartDate: Date, newEndDate: Date) => void;
}

export function DraggableTask({ task, date, onTaskEdit, onTaskResize }: DraggableTaskProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging
  } = useDraggable({
    id: `task-${task.id}-${date.toISOString()}`,
    data: {
      type: 'task',
      task,
      originalDate: date
    }
  });

  const position = getTaskPosition(task, date);
  
  const style = {
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 1000 : 1,
    backgroundColor: getCategoryColor(task.category),
  };

  const handleResizeStart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onTaskResize) {
      const newStartDate = new Date(date);
      onTaskResize(task, newStartDate, task.endDate);
    }
  };

  const handleResizeEnd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onTaskResize) {
      const newEndDate = new Date(date);
      onTaskResize(task, task.startDate, newEndDate);
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`draggable-task ${position.isStart ? 'task-start' : ''} ${position.isEnd ? 'task-end' : ''}`}
      {...listeners}
      {...attributes}
      onClick={(e) => {
        e.stopPropagation();
        onTaskEdit?.(task);
      }}
    >
      {position.isStart && (
        <div 
          className="resize-handle resize-start"
          onMouseDown={handleResizeStart}
        />
      )}
      
      <span className="task-title">{task.title}</span>
      
      {position.isEnd && (
        <div 
          className="resize-handle resize-end"
          onMouseDown={handleResizeEnd}
        />
      )}
    </div>
  );
}