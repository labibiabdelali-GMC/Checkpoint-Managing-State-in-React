# To-Do List App

A simple To-Do List application built with **React** and **Vite** that demonstrates state management, form validation, and browser storage persistence.

## Features

- **Add tasks** — fill in a name and description; both fields are required (validated before submission).
- **Edit tasks** — click the ✏️ button on any task to open a pre-filled edit form.
- **Delete tasks** — click the 🗑️ button; a confirmation dialog prevents accidental deletions.
- **Mark complete** — checkbox on each task toggles completion status; completed tasks are visually distinguished.
- **Persistence** — tasks are saved to `localStorage` automatically and restored on every page load.
- **Filter** — view All, Active, or Completed tasks using the filter tabs.
- **Sort** — sort tasks by Date Added, Priority, or Due Date.
- **Priority & due date** — optional fields on every task; overdue tasks are highlighted.
- **Dark mode** — respects `prefers-color-scheme` automatically.
- **Progress bar** — shows how many tasks have been completed.

## Project structure

```
src/
├── components/
│   ├── TaskForm.jsx   # Add / edit form with validation
│   ├── TaskItem.jsx   # Single task card
│   └── TaskList.jsx   # Filter/sort toolbar + task list
├── App.jsx            # Root component — owns all state & localStorage logic
├── App.css            # Application styles
├── index.css          # Design tokens (CSS variables) + global reset
└── main.jsx           # React DOM entry point
```

## Getting started

### Prerequisites

- **Node.js** v18 or later
- **npm** v9 or later

### Install dependencies

```bash
npm install
```

### Run in development mode

```bash
npm run dev
```

Open <http://localhost:5173> in your browser.

### Build for production

```bash
npm run build
```

The output will be in the `dist/` folder and can be served by any static file host.

### Preview the production build

```bash
npm run preview
```

## State management approach

All task state lives in `App.jsx` and flows down as props:

| State variable | Description |
|---|---|
| `tasks` | Array of all task objects (persisted in localStorage) |
| `editingTask` | The task currently being edited, or `null` |
| `showAddForm` | Boolean — controls visibility of the add form |
| `filter` | Active filter: `'all'` / `'active'` / `'completed'` |
| `sort` | Active sort: `'createdAt'` / `'priority'` / `'dueDate'` |

`localStorage` is read once via the `useState` initialiser function (`useState(loadTasks)`) and written back inside a `useEffect` that runs on every change to `tasks`.

## Technologies used

- [React 19](https://react.dev/)
- [Vite 6](https://vite.dev/)
- CSS custom properties (no third-party UI library)
