/**
 * TaskList Component
 *
 * Renders the toolbar (filter + sort controls) and the scrollable list
 * of TaskItem cards. Displays an empty-state message when no tasks match
 * the active filter.
 *
 * Props:
 *  - tasks    : array  – full task array passed down from App
 *  - filter   : string – current filter value ('all' | 'active' | 'completed')
 *  - sort     : string – current sort value ('createdAt' | 'priority' | 'dueDate')
 *  - onFilter : fn     – called with the new filter string
 *  - onSort   : fn     – called with the new sort string
 *  - onToggle : fn     – forwarded to TaskItem
 *  - onEdit   : fn     – forwarded to TaskItem
 *  - onDelete : fn     – forwarded to TaskItem
 */

import TaskItem from './TaskItem';

// Priority order used for sorting (higher number = higher priority)
const PRIORITY_ORDER = { high: 3, medium: 2, low: 1 };

/**
 * filterTasks
 * Returns only the tasks that match the current filter setting.
 */
function filterTasks(tasks, filter) {
  switch (filter) {
    case 'active':
      return tasks.filter((t) => !t.completed);
    case 'completed':
      return tasks.filter((t) => t.completed);
    default:
      return tasks;
  }
}

/**
 * sortTasks
 * Returns a new sorted array without mutating the original.
 */
function sortTasks(tasks, sort) {
  const copy = [...tasks];
  switch (sort) {
    case 'priority':
      // Higher priority first
      return copy.sort(
        (a, b) =>
          (PRIORITY_ORDER[b.priority] ?? 2) - (PRIORITY_ORDER[a.priority] ?? 2)
      );
    case 'dueDate':
      // Tasks without a due date go to the bottom
      return copy.sort((a, b) => {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      });
    case 'createdAt':
    default:
      // Newest first
      return copy.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
  }
}

export default function TaskList({
  tasks,
  filter,
  sort,
  onFilter,
  onSort,
  onToggle,
  onEdit,
  onDelete,
}) {
  // Derive the visible tasks from the filter + sort settings
  const visibleTasks = sortTasks(filterTasks(tasks, filter), sort);

  // Summary counts shown in the filter tabs
  const activeCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <section className="task-list-section">
      {/* ── Toolbar ─────────────────────────────────────────────── */}
      <div className="toolbar">
        {/* Filter tabs */}
        <div className="filter-tabs" role="tablist" aria-label="Filter tasks">
          {[
            { value: 'all', label: `All (${tasks.length})` },
            { value: 'active', label: `Active (${activeCount})` },
            { value: 'completed', label: `Completed (${completedCount})` },
          ].map(({ value, label }) => (
            <button
              key={value}
              role="tab"
              aria-selected={filter === value}
              className={`filter-tab ${filter === value ? 'filter-tab--active' : ''}`}
              onClick={() => onFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Sort selector */}
        <div className="sort-control">
          <label htmlFor="sort-select" className="sort-label">
            Sort by:
          </label>
          <select
            id="sort-select"
            className="form-input form-select sort-select"
            value={sort}
            onChange={(e) => onSort(e.target.value)}
          >
            <option value="createdAt">Date Added</option>
            <option value="priority">Priority</option>
            <option value="dueDate">Due Date</option>
          </select>
        </div>
      </div>

      {/* ── Task list ────────────────────────────────────────────── */}
      {visibleTasks.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state__icon">📋</span>
          <p className="empty-state__text">
            {filter === 'all'
              ? 'No tasks yet. Add your first task above!'
              : `No ${filter} tasks.`}
          </p>
        </div>
      ) : (
        <ul className="task-list" aria-label="Task list">
          {visibleTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
