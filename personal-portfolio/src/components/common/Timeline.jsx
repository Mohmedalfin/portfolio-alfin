import { formatMonth } from '../../utils/formatMonth.js';
import styles from './Timeline.module.css';

/** Dated rows, for work and study alike. An entry without `end` is still running. */
export default function Timeline({ entries, present }) {
  return (
    <ol>
      {entries.map((entry) => (
        <li key={`${entry.title}-${entry.start}`} className={styles.row}>
          <p className={`meta ${styles.period}`}>
            <time dateTime={entry.start}>{formatMonth(entry.start)}</time>
            {' — '}
            {entry.end ? <time dateTime={entry.end}>{formatMonth(entry.end)}</time> : present}
          </p>
          <div>
            <h3 className={styles.title}>{entry.title}</h3>
            <p>{entry.detail}</p>
          </div>
          <p className={styles.summary}>{entry.summary}</p>
        </li>
      ))}
    </ol>
  );
}
