import Scrub from './Scrub.jsx';
import styles from './CurveEdge.module.css';

const FLAT = { scaleY: 0, transformOrigin: 'top' };
const BULGED = { scaleY: 1, transformOrigin: 'top' };

/**
 * The light page bulging into the dark block below, flattening as that block comes into view.
 * Sits inside a positioned parent that leaves `--curve` of padding at its top.
 */
export default function CurveEdge() {
  return (
    <Scrub className={styles.curve} from={BULGED} to={FLAT} end="bottom bottom" aria-hidden="true">
      <svg className={styles.shape} viewBox="0 0 100 10" preserveAspectRatio="none">
        <path d="M0 0H100Q50 20 0 0Z" />
      </svg>
    </Scrub>
  );
}
