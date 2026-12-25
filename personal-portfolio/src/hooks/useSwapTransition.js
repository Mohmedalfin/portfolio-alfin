import { useLayoutEffect, useState } from 'react';
import { gsap, ScrollTrigger } from '../animations/gsap.js';
import { motion } from '../config/motion.js';
import { useReducedMotion } from './useReducedMotion.js';

/**
 * Fades the content of `ref` out before it is replaced, then raises the replacement.
 * Render what this returns, not `value`: it lags behind until the old content has left.
 */
export function useSwapTransition(ref, value) {
  const reducedMotion = useReducedMotion();
  const [shown, setShown] = useState(value);
  const current = reducedMotion ? value : shown;

  useLayoutEffect(() => {
    const element = ref.current;
    const { out, outEase, in: duration, y, ease } = motion.swap;

    if (value !== current) {
      const leave = gsap.to(element, {
        opacity: 0,
        duration: out,
        ease: outEase,
        overwrite: true,
        onComplete: () => setShown(value),
      });
      return () => leave.kill();
    }

    // Only after a fade, including one that was called off halfway.
    if (gsap.getProperty(element, 'opacity') < 1) {
      gsap.fromTo(
        element,
        { y, opacity: 0 },
        { y: 0, opacity: 1, duration, ease, overwrite: true, clearProps: 'transform,opacity' },
      );
    }
    ScrollTrigger.refresh();
    return undefined;
  }, [ref, value, current]);

  return current;
}
