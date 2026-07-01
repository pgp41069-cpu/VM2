import { useState, useRef, useEffect } from 'react';
import { PRIORITIES, CATEGORIES, getTodayString } from '../utils/helpers';
import styles from './TaskForm.module.css';

const emptyForm = {
  title: '',
  description: '',
  priority: 'medium',
  category: '',
  dueDate: '',
};

export default function TaskForm({ onSubmit, editingTask, onCancelEdit }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [expanded, setExpanded] = useState(false);
  const titleRef = useRef(null);

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title,
        description: editingTask.description || '',
        priority: editingTask.priority,
        category: editingTask.category || '',
        dueDate: editingTask.dueDate || '',
      });
      setExpanded(true);
      titleRef.current?.focus();
    }
  }, [editingTask]);

  const validate = () => {
    const newErrors = {};
    const trimmed = form.title.trim();
    if (!trimmed) {
      newErrors.title = 'Task title is required';
    } else if (trimmed.length > 200) {
      newErrors.title = 'Title must be under 200 characters';
    }
    if (form.description.length > 1000) {
      newErrors.description = 'Description must be under 1000 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
    });
    setForm(emptyForm);
    setErrors({});
    if (!editingTask) setExpanded(false);
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setErrors({});
    setExpanded(false);
    onCancelEdit?.();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && e.target.tagName !== 'TEXTAREA') {
      e.preventDefault();
      handleSubmit(e);
    }
    if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div className={styles.wrapper}>
      {!expanded && !editingTask ? (
        <button
          className={styles.trigger}
          onClick={() => {
            setExpanded(true);
            setTimeout(() => titleRef.current?.focus(), 50);
          }}
        >
          <span className={styles.triggerIcon}>+</span>
          Add a task...
        </button>
      ) : (
        <form onSubmit={handleSubmit} onKeyDown={handleKeyDown} className={styles.form}>
          <div className={styles.titleRow}>
            <input
              ref={titleRef}
              type="text"
              placeholder="What needs to be done?"
              value={form.title}
              onChange={(e) => {
                setForm({ ...form, title: e.target.value });
                if (errors.title) setErrors({ ...errors, title: '' });
              }}
              className={`${styles.titleInput} ${errors.title ? styles.inputError : ''}`}
              autoFocus
            />
          </div>
          {errors.title && <span className={styles.error}>{errors.title}</span>}

          <textarea
            placeholder="Add details (optional)"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className={styles.descInput}
            rows={2}
          />
          {errors.description && <span className={styles.error}>{errors.description}</span>}

          <div className={styles.metaRow}>
            <div className={styles.field}>
              <label className={styles.label}>Priority</label>
              <div className={styles.priorityGroup}>
                {Object.entries(PRIORITIES).map(([key, { label, color }]) => (
                  <button
                    key={key}
                    type="button"
                    className={`${styles.priorityBtn} ${form.priority === key ? styles.priorityActive : ''}`}
                    style={{
                      '--p-color': color,
                    }}
                    onClick={() => setForm({ ...form, priority: key })}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className={styles.select}
              >
                <option value="">None</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Due date</label>
              <input
                type="date"
                value={form.dueDate}
                min={getTodayString()}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                className={styles.dateInput}
              />
            </div>
          </div>

          <div className={styles.actions}>
            <button type="button" onClick={handleCancel} className={styles.cancelBtn}>
              Cancel
            </button>
            <button type="submit" className={styles.submitBtn}>
              {editingTask ? 'Save changes' : 'Add task'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
