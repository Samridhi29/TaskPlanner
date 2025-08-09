import React, { useState } from 'react';
import { TaskProvider, useTaskContext } from './context/TaskContext';
import { Calendar } from './components/Calendar/Calendar';
import { TaskModal } from './components/Modal/TaskModal';
import { FilterPanel } from './components/FilterPanel/FilterPanel';
import type { TaskCategory } from './types';
import './App.css';

function TaskPlannerApp() {
  const [currentDate] = useState(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStartDate, setSelectedStartDate] = useState<Date | null>(null);
  const [selectedEndDate, setSelectedEndDate] = useState<Date | null>(null);
  
  const { createTask, state } = useTaskContext();

  // Add some demo tasks on first load
  React.useEffect(() => {
    if (state.tasks.length === 0) {
      const today = new Date();
      const tomorrow = new Date(today);
      tomorrow.setDate(today.getDate() + 1);
      
      const nextWeek = new Date(today);
      nextWeek.setDate(today.getDate() + 7);
      
      const endOfNextWeek = new Date(nextWeek);
      endOfNextWeek.setDate(nextWeek.getDate() + 2);

      // Demo tasks
      createTask({
        title: 'Project Planning',
        category: 'To Do',
        startDate: today,
        endDate: tomorrow,
      });

      createTask({
        title: 'Code Review',
        category: 'In Progress',
        startDate: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000),
        endDate: new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000),
      });

      createTask({
        title: 'Sprint Demo',
        category: 'Review',
        startDate: nextWeek,
        endDate: endOfNextWeek,
      });

      createTask({
        title: 'Bug Fixes',
        category: 'Completed',
        startDate: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000),
        endDate: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000),
      });
    }
  }, [state.tasks.length, createTask]);

  const handleDragSelection = (startDate: Date, endDate: Date) => {
    setSelectedStartDate(startDate);
    setSelectedEndDate(endDate);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedStartDate(null);
    setSelectedEndDate(null);
  };

  const handleTaskCreate = (title: string, category: TaskCategory) => {
    if (selectedStartDate && selectedEndDate) {
      createTask({
        title,
        category,
        startDate: selectedStartDate,
        endDate: selectedEndDate,
      });
    }
    handleModalClose();
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Planner</h1>
      </header>
      
      <div className="app-content">
        <aside className="filter-section">
          <FilterPanel />
        </aside>
        
        <main className="calendar-section">
          <Calendar 
            currentDate={currentDate} 
            onDragSelection={handleDragSelection} 
          />
        </main>
      </div>

      <TaskModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSubmit={handleTaskCreate}
        startDate={selectedStartDate}
        endDate={selectedEndDate}
      />
    </div>
  );
}

function App() {
  return (
    <TaskProvider>
      <TaskPlannerApp />
    </TaskProvider>
  );
}

export default App
