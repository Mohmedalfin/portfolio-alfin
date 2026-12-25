import FadeIn from '../motion/FadeIn.jsx';
import SectionLabel from '../ui/SectionLabel.jsx';
import styles from './LabelledSection.module.css';

/** A section named in the left column, with its content beside it. */
export default function LabelledSection({ label, children }) {
  return (
    <section className={`container grid ${styles.section}`}>
      <SectionLabel className={styles.label}>{label}</SectionLabel>
      <FadeIn className={styles.body}>{children}</FadeIn>
    </section>
  );
}
