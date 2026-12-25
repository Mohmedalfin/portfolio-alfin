import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router';
import { paths } from '../../config/routes.js';
import { useMotion } from '../../hooks/useMotion.js';
import TransitionLink from '../motion/TransitionLink.jsx';
import styles from './MenuOverlay.module.css';

export default function MenuOverlay({ id, items, socials, copy }) {
  const { phase, menuOpen, closeMenu } = useMotion();
  const panelRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    panelRef.current.querySelector('a').focus({ preventScroll: true });
    const abort = new AbortController();
    document.addEventListener(
      'keydown',
      (event) => event.key === 'Escape' && closeMenu({ restoreFocus: true }),
      { signal: abort.signal },
    );
    return () => abort.abort();
  }, [menuOpen, closeMenu]);

  return (
    // During a transition the panel closes at once, hidden behind the curtain.
    <div className={styles.root} data-open={menuOpen} data-instant={phase === 'transitioning'}>
      <div
        className={styles.backdrop}
        aria-hidden="true"
        onClick={() => closeMenu({ restoreFocus: true })}
      />
      <div className={styles.sheet} id={id} inert={!menuOpen}>
        <svg className={styles.curve} viewBox="0 0 10 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M10 0Q-10 50 10 100Z" />
        </svg>
        <nav ref={panelRef} className={styles.panel} aria-label={copy.title} data-lenis-prevent>
          <p className={styles.label}>{copy.title}</p>
          <ul className={styles.links}>
            {items.map((item, index) => (
              <li key={item.path} style={{ '--index': index }}>
                <TransitionLink
                  as={NavLink}
                  to={item.path}
                  end={item.path === paths.home}
                  className={styles.link}
                >
                  {item.label}
                </TransitionLink>
              </li>
            ))}
          </ul>
          <div className={styles.socials}>
            <p className={styles.label}>{copy.socials}</p>
            <ul className={styles.socialList}>
              {socials.map((social) => (
                <li key={social.label}>
                  <a href={social.url} target="_blank" rel="noreferrer">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </div>
  );
}
