/**
 * App Component – root of the To-Do List application.
 *
 * State management logic (reducer, initialState, helpers) lives in
 * src/store/taskReducer.js and is imported here.
 */
import { useReducer, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { appReducer, initialState, saveTasks } from './store/taskReducer';
import './App.css';

// ── Component ──────────────────────────────────────────────────────────────

export default function App() {
  // Single useReducer replaces all previous useState calls
  const [state, dispatch] = useReducer(appReducer, initialState);
  const { tasks, editingTask, showAddForm, filter, sort } = state;

  // Persist tasks to localStorage whenever the task array changes
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  // ── Dispatch helpers (keep JSX clean) ──────────────────────────────────
  const handleAddTask    = (formData) => dispatch({ type: 'ADD_TASK',        payload: formData });
  const handleEditTask   = (formData) => dispatch({ type: 'EDIT_TASK',       payload: formData });
  const handleToggle     = (id)       => dispatch({ type: 'TOGGLE_COMPLETE', payload: id });
  const handleDelete     = (id)       => dispatch({ type: 'DELETE_TASK',     payload: id });
  const handleCancelEdit = ()         => dispatch({ type: 'CANCEL_EDIT' });
  const handleStartEdit  = (task)     => {
    dispatch({ type: 'START_EDIT', payload: task });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const progress = tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0;

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__inner">
          <h1 className="app-title">
            <span className="app-title__icon">✅</span> To-Do List
          </h1>
          <p className="app-subtitle">
            {completedCount} of {tasks.length} task{tasks.length !== 1 ? 's' : ''} completed
          </p>
          {tasks.length > 0 && (
            <div
              className="progress-bar"
              role="progressbar"
              aria-valuenow={Math.round(progress)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Task completion progress"
            >
              <div className="progress-bar__fill" style={{ width: `${progress}%` }} />
            </div>
          )}
        </div>
      </header>

      <main className="app-main">
        <div className="form-area">
          {editingTask ? (
            <TaskForm
              initialValues={editingTask}
              onSubmit={handleEditTask}
              onCancel={handleCancelEdit}
            />
          ) : showAddForm ? (
            <TaskForm
              onSubmit={handleAddTask}
              onCancel={() => dispatch({ type: 'HIDE_ADD_FORM' })}
            />
          ) : (
            <button
              className="btn btn--primary btn--add-toggle"
              onClick={() => dispatch({ type: 'SHOW_ADD_FORM' })}
            >
              + Add New Task
            </button>
          )}
        </div>

        <TaskList
          tasks={tasks}
          filter={filter}
          sort={sort}
          onFilter={(value) => dispatch({ type: 'SET_FILTER', payload: value })}
          onSort={(value)   => dispatch({ type: 'SET_SORT',   payload: value })}
          onToggle={handleToggle}
          onEdit={handleStartEdit}
          onDelete={handleDelete}
        />
      </main>

      <footer className="app-footer">
        <p>Built with React + Vite · Data saved in your browser</p>
      </footer>
    </div>
  );
}
