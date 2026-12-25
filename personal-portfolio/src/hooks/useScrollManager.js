import { useCallback, useEffect, useMemo, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap, ScrollTrigger } from '../animations/gsap.js';
import { media } from '../config/media.js';
import { motion } from '../config/motion.js';
import { useMediaQuery } from './useMediaQuery.js';
import { useReducedMotion } from './useReducedMotion.js';

/** Smooth scrolling plus a scroll lock that several owners can hold at once. */
export function useScrollManager() {
  const finePointer = useMediaQuery(media.finePointer);
  const reducedMotion = useReducedMotion();
  const smooth = finePointer && !reducedMotion;
  const lenisRef = useRef(null);
  const owners = useRef(new Set());

  useEffect(() => {
    if (!smooth) return undefined;

    const lenis = new Lenis({ lerp: motion.scroll.lerp, autoRaf: false });
    const frame = (time) => lenis.raf(time * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(frame);
    gsap.ticker.lagSmoothing(0);
    if (owners.current.size) lenis.stop();
    lenisRef.current = lenis;

    return () => {
      gsap.ticker.remove(frame);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [smooth]);

  const lock = useCallback((owner) => {
    if (!owners.current.size) {
      const root = document.documentElement;
      // Reserve the scrollbar's width so hiding it does not shift the layout.
      const gap = window.innerWidth - root.clientWidth;
      root.style.setProperty('--scrollbar-gap', `${gap}px`);
      root.dataset.scrollLocked = '';
      lenisRef.current?.stop();
    }
    owners.current.add(owner);
  }, []);

  const unlock = useCallback((owner) => {
    if (!owners.current.delete(owner) || owners.current.size) return;
    const root = document.documentElement;
    delete root.dataset.scrollLocked;
    root.style.removeProperty('--scrollbar-gap');
    lenisRef.current?.start();
  }, []);

  /** Drops any momentum left over from the previous page. */
  const settle = useCallback(() => {
    if (owners.current.size) return;
    lenisRef.current?.stop();
    lenisRef.current?.start();
  }, []);

  const scrollToTop = useCallback(() => {
    if (lenisRef.current) lenisRef.current.scrollTo(0);
    else window.scrollTo(0, 0);
  }, []);

  return useMemo(() => ({ lock, unlock, settle, scrollToTop }), [lock, unlock, settle, scrollToTop]);
}
