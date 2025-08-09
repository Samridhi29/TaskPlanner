import type { TaskCategory, TaskFilters } from '../../types';
import { useTaskContext } from '../../context/TaskContext';
import './FilterPanel.css';

export function FilterPanel() {
  const { state, setFilters } = useTaskContext();
  const filters = state.filters;

  const handleCategoryChange = (category: TaskCategory, checked: boolean) => {
    const newCategories = checked
      ? [...filters.categories, category]
      : filters.categories.filter(c => c !== category);
    
    setFilters({ categories: newCategories });
  };

  const handleTimeRangeChange = (timeRange: TaskFilters['timeRange']) => {
    setFilters({ timeRange });
  };

  const handleSearchChange = (searchQuery: string) => {
    setFilters({ searchQuery });
  };

  const clearFilters = () => {
    setFilters({
      categories: [],
      timeRange: 'all',
      searchQuery: '',
    });
  };

  const categories: TaskCategory[] = ['To Do', 'In Progress', 'Review', 'Completed'];
  const timeRanges = [
    { value: 'all' as const, label: 'All tasks' },
    { value: '1week' as const, label: 'Tasks within 1 week' },
    { value: '2weeks' as const, label: 'Tasks within 2 weeks' },
    { value: '3weeks' as const, label: 'Tasks within 3 weeks' },
  ];

  return (
    <div className="filter-panel">
      <div className="filter-header">
        <h3>Filters</h3>
        <button 
          className="clear-filters-btn" 
          onClick={clearFilters}
          disabled={filters.categories.length === 0 && filters.timeRange === 'all' && !filters.searchQuery}
        >
          Clear All
        </button>
      </div>

      {/* Search */}
      <div className="filter-section">
        <label className="filter-label">Search Tasks</label>
        <input
          type="text"
          placeholder="Search by task name..."
          value={filters.searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Category Filters */}
      <div className="filter-section">
        <label className="filter-label">Categories</label>
        <div className="checkbox-group">
          {categories.map(category => (
            <label key={category} className="checkbox-item">
              <input
                type="checkbox"
                checked={filters.categories.includes(category)}
                onChange={(e) => handleCategoryChange(category, e.target.checked)}
              />
              <span className="checkbox-label">{category}</span>
              <span 
                className="category-indicator" 
                style={{ backgroundColor: getCategoryColor(category) }}
              />
            </label>
          ))}
        </div>
      </div>

      {/* Time Range Filters */}
      <div className="filter-section">
        <label className="filter-label">Time Range</label>
        <div className="radio-group">
          {timeRanges.map(({ value, label }) => (
            <label key={value} className="radio-item">
              <input
                type="radio"
                name="timeRange"
                value={value}
                checked={filters.timeRange === value}
                onChange={(e) => handleTimeRangeChange(e.target.value as TaskFilters['timeRange'])}
              />
              <span className="radio-label">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Active Filters Summary */}
      {(filters.categories.length > 0 || filters.timeRange !== 'all' || filters.searchQuery) && (
        <div className="filter-summary">
          <div className="filter-summary-header">Active Filters:</div>
          <div className="active-filters">
            {filters.searchQuery && (
              <span className="filter-tag">
                Search: "{filters.searchQuery}"
              </span>
            )}
            {filters.categories.map(category => (
              <span key={category} className="filter-tag">
                {category}
              </span>
            ))}
            {filters.timeRange !== 'all' && (
              <span className="filter-tag">
                {timeRanges.find(t => t.value === filters.timeRange)?.label}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function getCategoryColor(category: TaskCategory): string {
  switch (category) {
    case 'To Do':
      return '#ef4444';
    case 'In Progress':
      return '#3b82f6';
    case 'Review':
      return '#f59e0b';
    case 'Completed':
      return '#10b981';
    default:
      return '#6b7280';
  }
}