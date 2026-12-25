import styles from './ViewToggle.module.css';

const icons = {
  list: 'M3 6h18M3 10h18M3 14h18M3 18h18',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
};

export default function ViewToggle({ value, onChange, labels, label }) {
  return (
    <div className={styles.group} role="group" aria-label={label}>
      {Object.entries(icons).map(([view, path]) => (
        <button
          key={view}
          type="button"
          className={styles.button}
          aria-label={labels[view]}
          aria-pressed={value === view}
          onClick={() => onChange(view)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={path} />
          </svg>
        </button>
      ))}
    </div>
  );
}
