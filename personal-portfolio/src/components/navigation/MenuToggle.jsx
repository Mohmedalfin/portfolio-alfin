import { motion } from '../../config/motion.js';
import { useMotion } from '../../hooks/useMotion.js';
import { useScrolledPast } from '../../hooks/useScrolledPast.js';
import RoundButton from '../ui/RoundButton.jsx';
import styles from './MenuToggle.module.css';

export default function MenuToggle({ label, controls }) {
  const { menuOpen, toggleMenu, toggleRef } = useMotion();
  const scrolled = useScrolledPast(motion.menuToggle.revealAfter);

  return (
    <div className={styles.floating} data-visible={scrolled || menuOpen}>
      <RoundButton
        ref={toggleRef}
        size="small"
        className={styles.toggle}
        aria-label={label}
        aria-expanded={menuOpen}
        aria-controls={controls}
        onClick={toggleMenu}
      >
        <span className={styles.bars} aria-hidden="true" />
      </RoundButton>
    </div>
  );
}
