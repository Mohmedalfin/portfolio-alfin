import CurveEdge from '../motion/CurveEdge.jsx';
import Magnetic from '../motion/Magnetic.jsx';
import ContactCta from './ContactCta.jsx';
import LocalTime from './LocalTime.jsx';
import styles from './Footer.module.css';

/** `invite` adds the curved edge and the contact call to action above the closing bar. */
export default function Footer({ profile, socials, copy, invite = true }) {
  return (
    <footer className={`${styles.footer} ${invite ? styles.curved : ''}`}>
      {invite && <CurveEdge />}
      {invite && <ContactCta copy={copy.cta} email={profile.email} />}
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
