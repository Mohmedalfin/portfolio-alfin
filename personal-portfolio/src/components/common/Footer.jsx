import Magnetic from '../motion/Magnetic.jsx';
import Scrub from '../motion/Scrub.jsx';
import ContactCta from './ContactCta.jsx';
import LocalTime from './LocalTime.jsx';
import styles from './Footer.module.css';

const FLAT = { scaleY: 0, transformOrigin: 'top' };
const BULGED = { scaleY: 1, transformOrigin: 'top' };

export default function Footer({ profile, socials, copy }) {
  return (
    <footer className={styles.footer}>
      {/* The page above bulges into the footer and flattens as the end comes into view. */}
      <Scrub className={styles.curve} from={BULGED} to={FLAT} end="bottom bottom" aria-hidden="true">
        <svg className={styles.shape} viewBox="0 0 100 10" preserveAspectRatio="none">
          <path d="M0 0H100Q50 20 0 0Z" />
        </svg>
      </Scrub>
      <ContactCta copy={copy.cta} email={profile.email} />
      <div className={`container ${styles.bar}`}>
        <p>
          © {new Date().getFullYear()} {profile.shortName}
        </p>
        <p>
          {copy.footer.localTime}: <LocalTime timeZone={profile.timezone} />
        </p>
        <ul className={styles.socials} aria-label={copy.footer.socials}>
          {socials.map((social) => (
            <li key={social.label}>
              <Magnetic strength={20}>
                <a className={styles.social} href={social.url} target="_blank" rel="noreferrer">
                  {social.label}
                </a>
              </Magnetic>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
