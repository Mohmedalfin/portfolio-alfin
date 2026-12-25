import Marquee from '../../components/motion/Marquee.jsx';
import Scrub from '../../components/motion/Scrub.jsx';
import LocalTime from '../../components/common/LocalTime.jsx';
import ResponsiveImage from '../../components/common/ResponsiveImage.jsx';
import { motion } from '../../config/motion.js';
import styles from './Hero.module.css';

// The hero starts at the top of the page, so its scroll range does too.
const range = { start: 'top top', end: 'bottom top' };

// The portrait is sized by height in the stylesheet; this is the width that results.
const portraitSizes = '(min-width: 1024px) 109vh, (min-width: 640px) 86vh, 72vh';

export default function Hero({ profile }) {
  return (
    <section className={styles.hero}>
      <Scrub className={styles.photo} {...motion.scrub.heroPhoto} {...range}>
        <div className={styles.rise} data-enter>
          <ResponsiveImage
            image={profile.portrait}
            sizes={portraitSizes}
            priority
            className={styles.portrait}
          />
        </div>
      </Scrub>

      <p className={`${styles.status} container`} data-enter>
        <span>{profile.location}</span>
        <LocalTime timeZone={profile.timezone} />
        <span className={styles.availability}>{profile.availability}</span>
      </p>

      <Scrub className={styles.role} {...motion.scrub.heroRole} {...range}>
        <div data-enter>
          <Scrub className={styles.arrow} {...motion.scrub.heroArrow} {...range} aria-hidden="true">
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
