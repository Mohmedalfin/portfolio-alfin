import FadeIn from '../motion/FadeIn.jsx';
import SectionLabel from '../ui/SectionLabel.jsx';
import styles from './LabelledSection.module.css';

/**
 * A section named in the left column, with its content beside it.
 * Pass `reveal={false}` when the content brings its own entrance.
 */
export default function LabelledSection({ label, reveal = true, children }) {
  const Body = reveal ? FadeIn : 'div';

  return (
    <section className={`container grid ${styles.section}`}>
      <SectionLabel className={styles.label}>{label}</SectionLabel>
      <Body className={styles.body}>{children}</Body>
    </section>
  );
}
