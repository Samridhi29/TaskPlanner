import { useDroppable } from '@dnd-kit/core';

interface DroppableDayProps {
  date: Date;
  children: React.ReactNode;
  isOver?: boolean;
}

export function DroppableDay({ date, children, isOver }: DroppableDayProps) {
  const { setNodeRef } = useDroppable({
    id: `day-${date.toISOString()}`,
    data: {
      type: 'day',
      date
    }
  });

  return (
    <div
      ref={setNodeRef}
      className={`droppable-day ${isOver ? 'drag-over' : ''}`}
    >
      {children}
    </div>
  );
}