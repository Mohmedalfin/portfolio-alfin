import { NavLink } from 'react-router';
import { paths } from '../../config/routes.js';
import Magnetic from '../motion/Magnetic.jsx';
import TransitionLink from '../motion/TransitionLink.jsx';
import styles from './Header.module.css';

/** Scrolls away with the page; the menu button takes over after that, and always on small screens. */
export default function Header({ name, items, overlay = false }) {
  return (
    <header className={`container ${styles.header} ${overlay ? styles.overlay : ''}`}>
      <Magnetic strength={20}>
        <TransitionLink to={paths.home} className={styles.name}>
          {name}
        </TransitionLink>
      </Magnetic>
      <nav aria-label="Main" className={styles.nav}>
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.path}>
              <Magnetic strength={20}>
                <TransitionLink as={NavLink} to={item.path} className={styles.link}>
                  {item.label}
                </TransitionLink>
              </Magnetic>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
