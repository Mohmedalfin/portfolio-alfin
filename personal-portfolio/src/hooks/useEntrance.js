import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../animations/gsap.js';
import { motion } from '../config/motion.js';
import { useReducedMotion } from './useReducedMotion.js';

/**
 * Raises every `[data-enter]` element inside `scopeRef` as the curtain opens.
 * Elements are hidden only while the curtain covers them, so they stay visible if this never runs.
 */
export function useEntrance(scopeRef, covered, pageKey) {
  const reducedMotion = useReducedMotion();
  const pending = useRef(false);

  useLayoutEffect(() => {
    if (reducedMotion) return;
    const targets = scopeRef.current.querySelectorAll('[data-enter]');
    const { y, duration, stagger, ease } = motion.entrance;

    if (covered) {
      gsap.set(targets, { y, opacity: 0 });
      pending.current = true;
    } else if (pending.current) {
      pending.current = false;
      gsap.to(targets, {
        y: 0,
        opacity: 1,
        duration,
        stagger,
        ease,
        overwrite: true,
        clearProps: 'transform,opacity',
        // Positions were measured while these sat low, so measure again once they have settled.
        // `true` waits for any scrolling to stop first.
        onComplete: () => ScrollTrigger.refresh(true),
      });
    }
  }, [scopeRef, covered, pageKey, reducedMotion]);
}
