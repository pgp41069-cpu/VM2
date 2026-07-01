import { useState } from 'react';
import { PRIORITIES, formatDate, isOverdue, isDueToday } from '../utils/helpers';
import styles from './TaskItem.module.css';

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const priority = PRIORITIES[task.priority];
  const overdue = !task.completed && isOverdue(task.dueDate);
  const dueToday = !task.completed && isDueToday(task.dueDate);

  const handleDelete = () => {
    setIsExiting(true);
    setTimeout(() => onDelete(task.id), 250);
  };

  const handleToggle = () => {
    onToggle(task.id);
  };

  return (
    <div
      className={`${styles.item} ${task.completed ? styles.completed : ''} ${isExiting ? styles.exiting : ''}`}
    >
      <button
        className={`${styles.checkbox} ${task.completed ? styles.checked : ''}`}
        onClick={handleToggle}
        aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
        style={{ '--check-color': task.completed ? 'var(--success)' : priority.color }}
      >
        {task.completed && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2.5 6L5 8.5L9.5 3.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      <div className={styles.content} onClick={() => !task.completed && onEdit(task)}>
        <div className={styles.titleRow}>
          <span className={styles.title}>{task.title}</span>
          <div className={styles.badges}>
            <span
              className={styles.priorityBadge}
              style={{ color: priority.color, background: priority.bg }}
            >
              {priority.label}
            </span>
            {task.category && (
              <span className={styles.categoryBadge}>{task.category}</span>
            )}
          </div>
        </div>

        {task.description && (
          <p className={styles.description}>{task.description}</p>
        )}

        {task.dueDate && (
          <span
            className={`${styles.dueDate} ${overdue ? styles.overdue : ''} ${dueToday ? styles.dueToday : ''}`}
          >
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" className={styles.calIcon}>
              <rect x="2" y="3" width="12" height="11" rx="2" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M2 7h12" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M5 1v3M11 1v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            {formatDate(task.dueDate)}
            {overdue && ' — overdue'}
          </span>
        )}
      </div>

      <div className={styles.actions}>
        {!showConfirm ? (
          <>
            {!task.completed && (
              <button
                className={styles.editBtn}
                onClick={() => onEdit(task)}
                aria-label="Edit task"
                title="Edit"
              >
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                  <path d="M11.5 2.5l2 2-8 8H3.5v-2l8-8z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
                </svg>
              </button>
            )}
            <button
              className={styles.deleteBtn}
              onClick={() => setShowConfirm(true)}
              aria-label="Delete task"
              title="Delete"
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                <path d="M3 4.5h10M6.5 4.5V3a1 1 0 011-1h1a1 1 0 011 1v1.5m1.5 0V13a1 1 0 01-1 1H5a1 1 0 01-1-1V4.5h8z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </>
        ) : (
          <div className={styles.confirmGroup}>
            <span className={styles.confirmText}>Delete?</span>
            <button className={styles.confirmYes} onClick={handleDelete}>Yes</button>
            <button className={styles.confirmNo} onClick={() => setShowConfirm(false)}>No</button>
          </div>
        )}
      </div>
    </div>
  );
}
