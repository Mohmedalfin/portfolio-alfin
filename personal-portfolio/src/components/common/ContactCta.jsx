import { paths } from '../../config/routes.js';
import Magnetic from '../motion/Magnetic.jsx';
import RoundButton from '../ui/RoundButton.jsx';
import styles from './ContactCta.module.css';

export default function ContactCta({ copy, email }) {
  return (
    <section className={`container ${styles.cta}`} aria-labelledby="contact-cta">
      <h2 id="contact-cta" className={styles.title}>
        {copy.title.map((line) => (
          <span key={line} className={styles.line}>
            {line}{' '}
          </span>
        ))}
      </h2>
      <div className={styles.divider}>
        <div className={styles.action}>
          <RoundButton to={paths.contact}>{copy.button}</RoundButton>
        </div>
      </div>
      <Magnetic strength={20}>
        <a className={styles.email} href={`mailto:${email}`}>
          {email}
        </a>
      </Magnetic>
    </section>
  );
}
