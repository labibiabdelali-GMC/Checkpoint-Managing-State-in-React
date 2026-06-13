/**
 * TaskItem Component
 *
 * Renders a single task card with its details and action buttons.
 * Completed tasks are visually distinguished via the "task--completed" CSS class.
 *
 * Props:
 *  - task     : object – the task data { id, name, description, completed,
 *                          priority, dueDate, createdAt }
 *  - onToggle : fn     – called with task id to toggle completion status
 *  - onEdit   : fn     – called with task object to open the edit form
 *  - onDelete : fn     – called with task id after delete confirmation
 */

// Priority label → CSS modifier mapping
const PRIORITY_CLASS = {
  low: 'badge--low',
  medium: 'badge--medium',
  high: 'badge--high',
};

// Format a YYYY-MM-DD date string to a human-readable locale string
const formatDate = (dateStr) => {
  if (!dateStr) return null;
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  /**
   * handleDelete
   * Shows a native browser confirmation dialog before calling onDelete.
   * This prevents accidental deletions.
   */
  const handleDelete = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${task.name}"?`
    );
    if (confirmed) {
      onDelete(task.id);
    }
  };

  // Determine whether the task is overdue (past due date and not completed)
  const isOverdue =
    !task.completed &&
    task.dueDate &&
    new Date(task.dueDate) < new Date(new Date().toDateString());

  return (
    <li
      className={[
        'task',
        task.completed ? 'task--completed' : 'task--active',
        isOverdue ? 'task--overdue' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* Completion checkbox */}
      <label className="task__checkbox-label" title="Mark as complete">
        <input
          type="checkbox"
          className="task__checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`Mark "${task.name}" as ${
            task.completed ? 'incomplete' : 'complete'
          }`}
        />
        <span className="task__checkbox-custom" />
      </label>

      {/* Task content */}
      <div className="task__content">
        <div className="task__header">
          <h3 className="task__name">{task.name}</h3>
          <div className="task__badges">
            {/* Priority badge */}
            <span
              className={`badge ${
                PRIORITY_CLASS[task.priority] || 'badge--medium'
              }`}
            >
              {task.priority}
            </span>
            {/* Overdue badge */}
            {isOverdue && <span className="badge badge--overdue">Overdue</span>}
          </div>
        </div>

        <p className="task__description">{task.description}</p>

        {/* Meta information */}
        <div className="task__meta">
          {task.dueDate && (
            <span className="task__due">
              Due: {formatDate(task.dueDate)}
            </span>
          )}
          <span className="task__created">
            Added:{' '}
            {new Date(task.createdAt).toLocaleDateString(undefined, {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            })}
          </span>
        </div>
      </div>

      {/* Action buttons */}
      <div className="task__actions">
        <button
          className="btn btn--icon btn--edit"
          onClick={() => onEdit(task)}
          title="Edit task"
          aria-label={`Edit "${task.name}"`}
        >
          ✏️
        </button>
        <button
          className="btn btn--icon btn--delete"
          onClick={handleDelete}
          title="Delete task"
          aria-label={`Delete "${task.name}"`}
        >
          🗑️
        </button>
      </div>
    </li>
  );
}
