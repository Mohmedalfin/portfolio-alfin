import { paths } from '../../config/routes.js';
import Magnetic from '../motion/Magnetic.jsx';
import RoundButton from '../ui/RoundButton.jsx';
import TitleLines from '../ui/TitleLines.jsx';
import styles from './ContactCta.module.css';

export default function ContactCta({ copy, email }) {
  return (
    <section className={`container ${styles.cta}`} aria-labelledby="contact-cta">
      <h2 id="contact-cta" className={styles.title}>
        <TitleLines lines={copy.title} />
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
