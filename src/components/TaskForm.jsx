/**
 * TaskForm Component
 *
 * Renders a form for adding a new task or editing an existing one.
 * Performs validation to ensure task name and description are not empty.
 * Supports optional priority and due-date fields (bonus features).
 *
 * Props:
 *  - initialValues : object  – pre-filled values when editing (undefined when adding)
 *  - onSubmit      : fn      – called with the form data object on valid submission
 *  - onCancel      : fn      – called when the user dismisses the form
 */

import { useState, useEffect } from 'react';

// Default empty state for the form fields
const EMPTY_FORM = {
  name: '',
  description: '',
  priority: 'medium',
  dueDate: '',
};

export default function TaskForm({ initialValues, onSubmit, onCancel }) {
  // Local form state – pre-filled when editing an existing task
  const [form, setForm] = useState(EMPTY_FORM);

  // Validation error messages keyed by field name
  const [errors, setErrors] = useState({});

  // Sync form fields whenever the component receives new initialValues
  // (e.g. user clicks Edit on a different task without unmounting the form)
  useEffect(() => {
    if (initialValues) {
      setForm({
        name: initialValues.name ?? '',
        description: initialValues.description ?? '',
        priority: initialValues.priority ?? 'medium',
        dueDate: initialValues.dueDate ?? '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [initialValues]);

  // Generic change handler – updates the matching field in form state
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear the error for this field as the user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  /**
   * validate
   * Returns true when all required fields are filled, otherwise populates
   * the errors state and returns false.
   */
  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) {
      newErrors.name = 'Task name is required.';
    }
    if (!form.description.trim()) {
      newErrors.description = 'Task description is required.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      name: form.name.trim(),
      description: form.description.trim(),
      priority: form.priority,
      dueDate: form.dueDate,
    });
    // Reset form to empty state after a successful add
    if (!initialValues) {
      setForm(EMPTY_FORM);
    }
  };

  const isEditing = Boolean(initialValues);

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <h2 className="task-form__title">
        {isEditing ? 'Edit Task' : 'Add New Task'}
      </h2>

      {/* Task Name */}
      <div className="form-group">
        <label htmlFor="name" className="form-label">
          Task Name <span className="required">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          className={`form-input ${errors.name ? 'form-input--error' : ''}`}
          placeholder="Enter task name…"
          value={form.name}
          onChange={handleChange}
          autoFocus={!isEditing}
        />
        {errors.name && (
          <p className="form-error" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      {/* Task Description */}
      <div className="form-group">
        <label htmlFor="description" className="form-label">
          Description <span className="required">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          className={`form-input form-textarea ${
            errors.description ? 'form-input--error' : ''
          }`}
          placeholder="Enter task description…"
          value={form.description}
          onChange={handleChange}
          rows={3}
        />
        {errors.description && (
          <p className="form-error" role="alert">
            {errors.description}
          </p>
        )}
      </div>

      {/* Priority (optional bonus feature) */}
      <div className="form-group">
        <label htmlFor="priority" className="form-label">
          Priority
        </label>
        <select
          id="priority"
          name="priority"
          className="form-input form-select"
          value={form.priority}
          onChange={handleChange}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {/* Due Date (optional bonus feature) */}
      <div className="form-group">
        <label htmlFor="dueDate" className="form-label">
          Due Date
        </label>
        <input
          id="dueDate"
          name="dueDate"
          type="date"
          className="form-input"
          value={form.dueDate}
          onChange={handleChange}
        />
      </div>

      {/* Action buttons */}
      <div className="form-actions">
        <button type="submit" className="btn btn--primary">
          {isEditing ? 'Save Changes' : 'Add Task'}
        </button>
        {isEditing && (
          <button
            type="button"
            className="btn btn--secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
