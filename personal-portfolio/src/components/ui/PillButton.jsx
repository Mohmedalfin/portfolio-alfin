import Magnetic from '../motion/Magnetic.jsx';
import TransitionLink from '../motion/TransitionLink.jsx';
import styles from './PillButton.module.css';

/** Outlined link for secondary actions, with an optional count. */
export default function PillButton({ to, count, onInk = false, children }) {
  return (
    <Magnetic>
      <TransitionLink to={to} className={`${styles.button} ${onInk ? styles.onInk : ''}`}>
        <span className={styles.label} data-magnetic-inner>
          {children}
          {count !== undefined && <sup className={styles.count}>{count}</sup>}
        </span>
      </TransitionLink>
    </Magnetic>
  );
}
