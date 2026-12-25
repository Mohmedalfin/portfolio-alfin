import { Link, NavLink, Outlet, useLoaderData } from 'react-router';
import { paths } from '../config/routes.js';
import styles from './RootLayout.module.css';

export default function RootLayout() {
  const { profile, navigation, copy } = useLoaderData();

  return (
    <>
      <a className="skip-link" href="#main">
        {copy.skipToContent}
      </a>
      {/* Temporary navigation; Phase 02 replaces it with the real header and menu. */}
      <header className={`container ${styles.header}`}>
        <Link to={paths.home}>{profile.shortName}</Link>
        <nav aria-label="Main" className={styles.nav}>
          {navigation.map((item) => (
            <NavLink key={item.path} to={item.path}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main id="main" tabIndex={-1} className={styles.main}>
        <Outlet />
      </main>
    </>
  );
}
