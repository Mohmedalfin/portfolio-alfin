import ResponsiveImage from '../../components/common/ResponsiveImage.jsx';
import Scrub from '../../components/motion/Scrub.jsx';
import { motion } from '../../config/motion.js';
import styles from './AboutIntro.module.css';

export default function AboutIntro({ text, facts, photo }) {
  return (
    <section className={`container grid ${styles.intro}`}>
      <div className={styles.side} data-enter>
        <p>{text}</p>
        <dl className={styles.facts}>
          {facts.map(([term, value]) => (
            <div key={term}>
              <dt className="meta">{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className={styles.photo} data-enter>
        <Scrub className={styles.frame} {...motion.scrub.photo}>
          <ResponsiveImage image={photo} priority className={styles.image} />
        </Scrub>
      </div>
    </section>
  );
}
