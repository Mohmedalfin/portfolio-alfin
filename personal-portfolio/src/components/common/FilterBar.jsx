import { Link } from 'react-router';
import styles from './FilterBar.module.css';

/** Category filters as links, so the choice lives in the address and works with back and forward. */
export default function FilterBar({ options, active, label }) {
  return (
    <nav aria-label={label}>
      <ul className={styles.list}>
        {options.map((option) => {
          const current = option.slug === active;
          return (
            <li key={option.slug}>
              <Link
                to={{ search: option.slug ? `?category=${option.slug}` : '' }}
                replace={current}
                preventScrollReset
                className={styles.option}
                aria-current={current ? 'true' : undefined}
              >
                {option.name}
                <sup className={styles.count}>{option.count}</sup>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
