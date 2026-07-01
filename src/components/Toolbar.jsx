import { CATEGORIES } from '../utils/helpers';
import styles from './Toolbar.module.css';

export default function Toolbar({ search, onSearchChange, filter, onFilterChange, sortBy, onSortChange }) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.searchBox}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={styles.searchIcon}>
          <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className={styles.searchInput}
        />
        {search && (
          <button className={styles.clearBtn} onClick={() => onSearchChange('')} aria-label="Clear search">
            ×
          </button>
        )}
      </div>

      <div className={styles.controls}>
        <div className={styles.filterGroup}>
          <label className={styles.controlLabel}>Status</label>
          <select
            value={filter.status}
            onChange={(e) => onFilterChange({ ...filter, status: e.target.value })}
            className={styles.select}
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="overdue">Overdue</option>
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.controlLabel}>Priority</label>
          <select
            value={filter.priority}
            onChange={(e) => onFilterChange({ ...filter, priority: e.target.value })}
            className={styles.select}
          >
            <option value="all">All</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.controlLabel}>Category</label>
          <select
            value={filter.category}
            onChange={(e) => onFilterChange({ ...filter, category: e.target.value })}
            className={styles.select}
          >
            <option value="all">All</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.controlLabel}>Sort</label>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className={styles.select}
          >
            <option value="created">Newest first</option>
            <option value="priority">Priority</option>
            <option value="dueDate">Due date</option>
            <option value="alphabetical">A → Z</option>
          </select>
        </div>
      </div>
    </div>
  );
}
