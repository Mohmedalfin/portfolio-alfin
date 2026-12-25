import Marquee from '../../components/motion/Marquee.jsx';
import Scrub from '../../components/motion/Scrub.jsx';
import LocalTime from '../../components/common/LocalTime.jsx';
import ResponsiveImage from '../../components/common/ResponsiveImage.jsx';
import styles from './Hero.module.css';

const LAG = { from: { yPercent: 0 }, to: { yPercent: 18 } };
const RISE = { from: { y: 0 }, to: { y: -80 } };
const TURN = { from: { rotate: 0 }, to: { rotate: 90 } };

// The hero starts at the top of the page, so its scroll range does too.
const range = { start: 'top top', end: 'bottom top' };

export default function Hero({ profile }) {
  return (
    <section className={styles.hero}>
      <Scrub className={styles.photo} {...LAG} {...range}>
        <div className={styles.rise} data-enter>
          <ResponsiveImage image={profile.portrait} priority className={styles.portrait} />
        </div>
      </Scrub>

      <p className={`${styles.status} container`} data-enter>
        <span>{profile.location}</span>
        <LocalTime timeZone={profile.timezone} />
        <span className={styles.availability}>{profile.availability}</span>
      </p>

      <Scrub className={styles.role} {...RISE} {...range}>
        <div data-enter>
          <Scrub className={styles.arrow} {...TURN} {...range} aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M5 5l14 14M19 8v11H8" />
            </svg>
          </Scrub>
          <h1 className={styles.heading}>
            <span className="visually-hidden">{profile.name}, </span>
            <span className={styles.roleText}>{profile.role}</span>
          </h1>
        </div>
      </Scrub>

      <div className={styles.name} data-enter>
        <Marquee text={profile.name} className={styles.marquee} />
      </div>
    </section>
  );
}
