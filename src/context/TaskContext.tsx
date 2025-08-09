import { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';
import type { Task, TaskFilters } from '../types';

interface TaskState {
  tasks: Task[];
  filters: TaskFilters;
}

type TaskAction =
  | { type: 'CREATE_TASK'; payload: Omit<Task, 'id' | 'createdAt'> }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'SET_FILTERS'; payload: Partial<TaskFilters> };

const initialFilters: TaskFilters = {
  categories: [],
  timeRange: 'all',
  searchQuery: '',
};

const initialState: TaskState = {
  tasks: [],
  filters: initialFilters,
};

function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case 'CREATE_TASK':
      return {
        ...state,
        tasks: [
          ...state.tasks,
          {
            ...action.payload,
            id: crypto.randomUUID(),
            createdAt: new Date(),
          },
        ],
      };
    
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task => 
          task.id === action.payload.id ? action.payload : task
        ),
      };
    
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload),
      };
    
    case 'SET_FILTERS':
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };
    
    default:
      return state;
  }
}

interface TaskContextType {
  state: TaskState;
  createTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (task: Task) => void;
  deleteTask: (taskId: string) => void;
  setFilters: (filters: Partial<TaskFilters>) => void;
  getFilteredTasks: () => Task[];
}

const TaskContext = createContext<TaskContextType | null>(null);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const createTask = (task: Omit<Task, 'id' | 'createdAt'>) => {
    dispatch({ type: 'CREATE_TASK', payload: task });
  };

  const updateTask = (task: Task) => {
    dispatch({ type: 'UPDATE_TASK', payload: task });
  };

  const deleteTask = (taskId: string) => {
    dispatch({ type: 'DELETE_TASK', payload: taskId });
  };

  const setFilters = (filters: Partial<TaskFilters>) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  };

  const getFilteredTasks = (): Task[] => {
    let filtered = state.tasks;

    // Filter by categories
    if (state.filters.categories.length > 0) {
      filtered = filtered.filter(task =>
        state.filters.categories.includes(task.category)
      );
    }

    // Filter by search query
    if (state.filters.searchQuery) {
      const query = state.filters.searchQuery.toLowerCase();
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(query)
      );
    }

    // Filter by time range
    if (state.filters.timeRange !== 'all') {
      const now = new Date();
      const days = state.filters.timeRange === '1week' ? 7 
        : state.filters.timeRange === '2weeks' ? 14 
        : 21; // 3weeks
      
      const cutoffDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
      filtered = filtered.filter(task => task.startDate >= cutoffDate);
    }

    return filtered;
  };

  const value: TaskContextType = {
    state,
    createTask,
    updateTask,
    deleteTask,
    setFilters,
    getFilteredTasks,
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskContext() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
}