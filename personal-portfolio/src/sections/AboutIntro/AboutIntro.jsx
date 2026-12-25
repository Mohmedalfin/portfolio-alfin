import ResponsiveImage from '../../components/common/ResponsiveImage.jsx';
import Scrub from '../../components/motion/Scrub.jsx';
import styles from './AboutIntro.module.css';

// The photograph is a little larger than its frame, so it can drift without showing an edge.
const DRIFT = { from: { yPercent: -5, scale: 1.12 }, to: { yPercent: 5, scale: 1.12 } };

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
        <Scrub className={styles.frame} {...DRIFT}>
          <ResponsiveImage image={photo} priority className={styles.image} />
        </Scrub>
      </div>
    </section>
  );
}
