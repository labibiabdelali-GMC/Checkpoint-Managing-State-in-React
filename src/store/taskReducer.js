/**
 * taskReducer.js
 *
 * Contains all state management logic for the To-Do app:
 *  - localStorage helpers (loadTasks, saveTasks)
 *  - generateId utility
 *  - initialState object
 *  - appReducer pure function
 */

// ── localStorage key ───────────────────────────────────────────────────────

export const STORAGE_KEY = 'todo-app-tasks';

// ── Helpers ────────────────────────────────────────────────────────────────

/**
 * loadTasks
 * Reads the persisted task array from localStorage.
 * Returns an empty array when nothing is stored or JSON is invalid.
 */
export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * saveTasks
 * Serialises the task array to localStorage.
 */
export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

/**
 * generateId
 * Creates a simple unique id for a new task using timestamp + random suffix.
 */
export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

// ── Initial state ──────────────────────────────────────────────────────────

export const initialState = {
  tasks: loadTasks(),   // array of task objects (persisted in localStorage)
  editingTask: null,    // task object being edited, or null
  showAddForm: false,   // whether the add-task form is visible
  filter: 'all',        // 'all' | 'active' | 'completed'
  sort: 'createdAt',    // 'createdAt' | 'priority' | 'dueDate'
};

// ── Reducer ────────────────────────────────────────────────────────────────

/**
 * appReducer
 * Pure function: (state, action) → next state.
 * Every user interaction dispatches one of the action types below.
 */
export function appReducer(state, action) {
  switch (action.type) {

    case 'ADD_TASK': {
      // Prepend a new task built from the submitted form data
      const newTask = {
        id: generateId(),
        ...action.payload,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      return {
        ...state,
        tasks: [newTask, ...state.tasks],
        showAddForm: false,
      };
    }

    case 'EDIT_TASK':
      // Replace the matching task with updated data and close the edit form
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === state.editingTask.id ? { ...t, ...action.payload } : t
        ),
        editingTask: null,
      };

    case 'TOGGLE_COMPLETE':
      // Flip the completed flag for the task with the given id
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload ? { ...t, completed: !t.completed } : t
        ),
      };

    case 'DELETE_TASK':
      // Remove the task; close the edit form if that task was being edited
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload),
        editingTask:
          state.editingTask?.id === action.payload ? null : state.editingTask,
      };

    case 'START_EDIT':
      // Open the edit form pre-filled with the selected task
      return { ...state, editingTask: action.payload, showAddForm: false };

    case 'CANCEL_EDIT':
      return { ...state, editingTask: null };

    case 'SHOW_ADD_FORM':
      return { ...state, showAddForm: true };

    case 'HIDE_ADD_FORM':
      return { ...state, showAddForm: false };

    case 'SET_FILTER':
      return { ...state, filter: action.payload };

    case 'SET_SORT':
      return { ...state, sort: action.payload };

    default:
      return state;
  }
}
