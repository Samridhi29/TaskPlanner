import { useState, useEffect } from 'react';
import type { TaskCategory } from '../../types';
import { formatDisplayDate } from '../../utils/dateUtils';
import './TaskModal.css';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (title: string, category: TaskCategory) => void;
  startDate: Date | null;
  endDate: Date | null;
  initialTitle?: string;
  initialCategory?: TaskCategory;
}

export function TaskModal({
  isOpen,
  onClose,
  onSubmit,
  startDate,
  endDate,
  initialTitle = '',
  initialCategory = 'To Do',
}: TaskModalProps) {
  const [title, setTitle] = useState(initialTitle);
  const [category, setCategory] = useState<TaskCategory>(initialCategory);

  useEffect(() => {
    setTitle(initialTitle);
    setCategory(initialCategory);
  }, [initialTitle, initialCategory]);

  useEffect(() => {
    if (isOpen) {
      setTitle('');
      setCategory('To Do');
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    onSubmit(title.trim(), category);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen || !startDate || !endDate) return null;

  const isSameDay = startDate.getTime() === endDate.getTime();
  const dateRange = isSameDay 
    ? formatDisplayDate(startDate)
    : `${formatDisplayDate(startDate)} - ${formatDisplayDate(endDate)}`;

  const categories: TaskCategory[] = ['To Do', 'In Progress', 'Review', 'Completed'];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="modal-header">
          <h2>Create New Task</h2>
          <button 
            type="button" 
            className="modal-close" 
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        <div className="modal-body">
          <div className="date-info">
            <span className="date-label">Date:</span>
            <span className="date-range">{dateRange}</span>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="task-title">Task Name</label>
              <input
                id="task-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter task name..."
                autoFocus
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="task-category">Category</label>
              <select
                id="task-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as TaskCategory)}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="modal-actions">
              <button type="button" onClick={onClose} className="btn-secondary">
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                Create Task
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}