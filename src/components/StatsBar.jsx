import { isOverdue } from '../utils/helpers';
import styles from './StatsBar.module.css';

export default function StatsBar({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const active = total - completed;
  const overdue = tasks.filter((t) => !t.completed && isOverdue(t.dueDate)).length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className={styles.bar}>
      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statNum}>{active}</span>
          <span className={styles.statLabel}>active</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.stat}>
          <span className={styles.statNum}>{completed}</span>
          <span className={styles.statLabel}>done</span>
        </div>
        {overdue > 0 && (
          <>
            <div className={styles.divider} />
            <div className={`${styles.stat} ${styles.overduestat}`}>
              <span className={styles.statNum}>{overdue}</span>
              <span className={styles.statLabel}>overdue</span>
            </div>
          </>
        )}
      </div>

      <div className={styles.progressWrap}>
        <div className={styles.progressTrack}>
          <div
            className={styles.progressFill}
            style={{ width: `${percent}%` }}
          />
        </div>
        <span className={styles.progressText}>{percent}%</span>
      </div>
    </div>
  );
}
