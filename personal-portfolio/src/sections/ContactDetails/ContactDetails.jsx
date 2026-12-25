import CopyButton from '../../components/common/CopyButton.jsx';
import LocalTime from '../../components/common/LocalTime.jsx';
import Magnetic from '../../components/motion/Magnetic.jsx';
import SectionLabel from '../../components/ui/SectionLabel.jsx';
import styles from './ContactDetails.module.css';

export default function ContactDetails({ profile, socials, copy, clipboard, className = '' }) {
  return (
    <div className={`${styles.details} ${className}`}>
      <section className={styles.block}>
        <SectionLabel>{copy.emailLabel}</SectionLabel>
        <Magnetic strength={20}>
          <a className={styles.email} href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </Magnetic>
        <CopyButton text={profile.email} label={copy.copyEmail} {...clipboard} />
      </section>

      <section className={styles.block}>
        <SectionLabel>{copy.elsewhere}</SectionLabel>
        <ul className={styles.socials}>
          {socials.map((social) => (
            <li key={social.label}>
              <a className={styles.social} href={social.url} target="_blank" rel="noreferrer">
                {social.label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.block}>
        <SectionLabel>{copy.location}</SectionLabel>
        <p>{profile.location}</p>
        <p>
          {copy.localTime}: <LocalTime timeZone={profile.timezone} />
        </p>
      </section>
    </div>
  );
}
