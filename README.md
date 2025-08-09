# Task Planner - Month View Calendar

A React-based task planning application with drag & drop functionality, task scheduling, and filtering capabilities.

## Features

- **Interactive Calendar View**: Full month view with day-by-day task display
- **Task Creation**: Click and drag across days to create tasks with custom names and categories
- **Drag & Drop**: Move tasks between days by dragging them
- **Task Resizing**: Resize tasks by dragging their edges to adjust start/end dates
- **Task Categories**: Organize tasks with 4 categories:
  - To Do (Red)
  - In Progress (Blue)
  - Review (Orange)
  - Completed (Green)
- **Advanced Filtering**: 
  - Filter by categories (multi-select)
  - Filter by time range (1 week, 2 weeks, 3 weeks)
  - Live search by task name
- **Modern UI**: Clean, responsive design with visual feedback

## Tech Stack

- **React 19** with TypeScript
- **Vite** for fast development and building
- **@dnd-kit** for drag and drop functionality
- **date-fns** for date utilities
- **CSS3** for styling

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd task-planner
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Building for Production

```bash
npm run build
```

## Usage

### Creating Tasks
1. Click and drag across calendar days to select a date range
2. Enter task name and select category in the modal
3. Click "Create Task" to add the task

### Managing Tasks
- **Move Tasks**: Drag tasks to different days
- **Resize Tasks**: Hover over task edges and drag to resize
- **Filter Tasks**: Use the sidebar to filter by category, time range, or search
- **Edit Tasks**: Click on tasks to edit (coming soon)

### Demo Data
The app includes sample tasks on first load to demonstrate functionality.

## Project Structure

```
src/
├── components/
│   ├── Calendar/          # Calendar view components
│   ├── DragDrop/          # Drag & drop functionality
│   ├── FilterPanel/       # Filtering sidebar
│   └── Modal/            # Task creation modal
├── context/              # React context for state management
├── types/               # TypeScript type definitions
├── utils/              # Utility functions
└── App.tsx            # Main application component
```

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## License

MIT License
