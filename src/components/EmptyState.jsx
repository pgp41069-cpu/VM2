import styles from './EmptyState.module.css';

export default function EmptyState({ hasFilters }) {
  return (
    <div className={styles.empty}>
      <div className={styles.icon}>
        {hasFilters ? (
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4"/>
            <path d="M18 24h12M24 18v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.4"/>
          </svg>
        ) : (
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <rect x="10" y="12" width="28" height="24" rx="4" stroke="currentColor" strokeWidth="2"/>
            <path d="M16 22h16M16 28h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="36" cy="14" r="6" fill="var(--accent)" stroke="var(--bg-surface)" strokeWidth="2"/>
            <path d="M34 14l1.5 1.5L38 12.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </div>
      <h3 className={styles.title}>
        {hasFilters ? 'No tasks match your filters' : 'No tasks yet'}
      </h3>
      <p className={styles.subtitle}>
        {hasFilters
          ? 'Try adjusting your search or filters to find what you\'re looking for.'
          : 'Add your first task above to start organizing your work.'}
      </p>
    </div>
  );
}
