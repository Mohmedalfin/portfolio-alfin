import { useCallback, useRef } from 'react';
import { Outlet, ScrollRestoration, useLoaderData, useLocation, useMatches } from 'react-router';
import Footer from '../components/common/Footer.jsx';
import MotionProvider from '../components/motion/MotionProvider.jsx';
import Header from '../components/navigation/Header.jsx';
import MenuOverlay from '../components/navigation/MenuOverlay.jsx';
import MenuToggle from '../components/navigation/MenuToggle.jsx';
import { paths } from '../config/routes.js';
import { useEntrance } from '../hooks/useEntrance.js';
import { useMotion } from '../hooks/useMotion.js';
import { pageName } from '../utils/pageName.js';
import styles from './RootLayout.module.css';

const MENU_ID = 'site-menu';

// Every freshly loaded page has the history key 'default', so those are told apart by address.
// Otherwise a newly typed address would open at the last page's scroll position.
const scrollKey = ({ key, pathname, search }) => (key === 'default' ? `${pathname}${search}` : key);

function Shell({ profile, navigation, socials, copy }) {
  const { covered, menuOpen } = useMotion();
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const handle = useMatches().at(-1)?.handle ?? {};
  useEntrance(mainRef, covered, pathname);

  return (
    // Nothing is reachable behind the curtain; behind the open menu only its button and panel are.
    // The menu button sits before the content so keyboard users reach it early.
    <div inert={covered} className={styles.shell}>
      <div inert={menuOpen}>
        <a className="skip-link" href="#main">
          {copy.skipToContent}
        </a>
        <Header name={profile.shortName} items={navigation} overlay={handle.overlayHeader} />
      </div>
      <MenuToggle label={copy.menu.toggle} controls={MENU_ID} />
      <MenuOverlay
        id={MENU_ID}
        items={[{ label: copy.home, path: paths.home }, ...navigation]}
        socials={socials}
        copy={copy.menu}
      />
      <main
        ref={mainRef}
        id="main"
        tabIndex={-1}
        inert={menuOpen}
        className={styles.main}
        data-overlay-header={handle.overlayHeader || undefined}
        data-flush={handle.footer === 'bar' || undefined}
      >
        <Outlet />
      </main>
      {handle.footer && (
        <div inert={menuOpen}>
          {/* Remounted per page so its scroll positions are measured afresh. */}
          <Footer
            key={pathname}
            profile={profile}
            socials={socials}
            copy={copy}
            invite={handle.footer !== 'bar'}
          />
        </div>
      )}
    </div>
  );
}

export default function RootLayout() {
  const site = useLoaderData();
  const { profile, navigation, copy } = site;
  const { pathname } = useLocation();
  const getPageName = useCallback(
    (path) => pageName(path, navigation, copy.home),
    [navigation, copy.home],
  );

  return (
    <MotionProvider
      introWords={pathname === paths.home ? profile.preloaderWords : [getPageName(pathname)]}
      getPageName={getPageName}
    >
      <Shell {...site} />
      <ScrollRestoration getKey={scrollKey} />
    </MotionProvider>
  );
}
