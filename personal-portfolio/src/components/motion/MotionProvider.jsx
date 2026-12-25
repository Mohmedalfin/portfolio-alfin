import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { ScrollTrigger } from '../../animations/gsap.js';
import { media } from '../../config/media.js';
import { motion } from '../../config/motion.js';
import { preloadPage } from '../../config/pages.js';
import { MotionContext } from '../../hooks/useMotion.js';
import { useScrollManager } from '../../hooks/useScrollManager.js';
import { focusHeading } from '../../utils/focusHeading.js';
import { hasSeenIntro, markIntroSeen } from '../../utils/introSession.js';
import PageCurtain from './PageCurtain.jsx';

const prefersReducedMotion = () => window.matchMedia(media.reducedMotion).matches;

// Resolves once a frame has been painted with everything scheduled before the call.
const nextPaint = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

/**
 * The one owner of app-wide motion state: intro, page transitions, menu and scroll lock.
 * `phase` is preloading, idle, menu or transitioning; `covered` is true while the curtain hides the page.
 */
export default function MotionProvider({ introWords, getPageName, children }) {
  const [stage, setStage] = useState(() =>
    hasSeenIntro() || prefersReducedMotion() ? 'idle' : 'preloading',
  );
  const [covered, setCovered] = useState(stage === 'preloading');
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, key } = useLocation();
  const navigate = useNavigate();
  const { lock, unlock, settle, scrollToTop } = useScrollManager();

  const curtain = useRef(null);
  const busy = useRef(false);
  const committed = useRef(null);
  const focusPending = useRef(false);
  const current = useRef({ pathname, key });
  const toggleRef = useRef(null);
  const words = useRef(introWords);

  // Intro: once per session, skippable with any click or key.
  useEffect(() => {
    delete document.documentElement.dataset.intro;
    if (stage !== 'preloading') return undefined;

    lock('intro');
    const timeline = curtain.current.intro({
      words: words.current,
      onReveal: () => setCovered(false),
      onDone: () => {
        markIntroSeen();
        setStage('idle');
      },
    });
    const abort = new AbortController();
    const skip = () => timeline.progress(1);
    // 'click', not 'pointerdown': a tap must not fall through to the page it reveals.
    window.addEventListener('click', skip, { signal: abort.signal });
    window.addEventListener('keydown', skip, { signal: abort.signal });

    return () => {
      abort.abort();
      timeline.kill();
      unlock('intro');
    };
  }, [stage, lock, unlock]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    lock('menu');
    return () => unlock('menu');
  }, [menuOpen, lock, unlock]);

  // Runs after the new page is on screen, for transitions and for back/forward alike.
  // Every navigation has a new key, even one that lands on the same path again.
  useEffect(() => {
    if (current.current.key === key) return undefined;
    const samePage = current.current.pathname === pathname;
    current.current = { pathname, key };
    if (busy.current) {
      setMenuOpen(false);
      committed.current?.();
      return undefined;
    }
    if (samePage) return undefined;
    setMenuOpen(false);
    settle();
    ScrollTrigger.refresh();
    focusPending.current = true;
    return undefined;
  }, [pathname, key, settle]);

  // Declared after the effect above: waits until an open menu has closed and released the page.
  useEffect(() => {
    if (!focusPending.current || menuOpen) return;
    focusPending.current = false;
    focusHeading();
  }, [key, menuOpen]);

  const closeMenu = useCallback(({ restoreFocus = false } = {}) => {
    setMenuOpen(false);
    if (restoreFocus) toggleRef.current?.focus({ preventScroll: true });
  }, []);

  const toggleMenu = useCallback(() => {
    if (!busy.current) setMenuOpen((open) => !open);
  }, []);

  const transitionTo = useCallback(
    async (to) => {
      if (busy.current) return;
      if (to === current.current.pathname) {
        closeMenu();
        scrollToTop();
        return;
      }

      busy.current = true;
      const fade = prefersReducedMotion();
      setStage('transitioning');
      lock('transition');
      preloadPage(to);
      const startKey = current.current.key;
      await curtain.current.cover({ label: getPageName(to), fade });
      setCovered(true);

      // If the visitor used back or forward while the curtain closed, their choice wins.
      if (current.current.key === startKey) {
        const arrival = new Promise((resolve) => {
          const timeout = setTimeout(resolve, motion.transition.timeout * 1000);
          committed.current = () => {
            clearTimeout(timeout);
            resolve();
          };
        });
        navigate(to);
        await arrival;
        committed.current = null;
      }

      unlock('transition');
      lock('transition'); // re-measure the scrollbar on the new page
      ScrollTrigger.refresh();
      setCovered(false);
      // Let the new page set up its reveals before the curtain starts to move.
      if (!fade) await nextPaint();
      await curtain.current.reveal({ fade });

      unlock('transition');
      setStage('idle');
      busy.current = false;
      focusHeading();
    },
    [closeMenu, scrollToTop, getPageName, lock, unlock, navigate],
  );

  const phase = stage === 'idle' && menuOpen ? 'menu' : stage;
  const value = useMemo(
    () => ({ phase, covered, menuOpen, toggleRef, toggleMenu, closeMenu, transitionTo }),
    [phase, covered, menuOpen, toggleMenu, closeMenu, transitionTo],
  );

  return (
    <MotionContext value={value}>
      {children}
      <PageCurtain ref={curtain} initiallyCovered={stage === 'preloading'} />
    </MotionContext>
  );
}
