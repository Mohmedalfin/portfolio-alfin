import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsap.js';
import { media } from '../../config/media.js';
import { motion } from '../../config/motion.js';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import styles from './Magnetic.module.css';

/**
 * Pulls its only child towards the pointer. An element marked `data-magnetic-inner` moves a
 * little further. The wrapper stays still, so measuring it does not chase the moving child.
 */
export default function Magnetic({ children, strength = motion.magnetic.strength }) {
  const ref = useRef(null);
  const finePointer = useMediaQuery(media.finePointer);
  const reducedMotion = useReducedMotion();
  const enabled = finePointer && !reducedMotion;

  useEffect(() => {
    if (!enabled) return undefined;

    const wrapper = ref.current;
    const target = wrapper.firstElementChild;
    const inner = target.querySelector('[data-magnetic-inner]');
    const moving = inner ? [target, inner] : [target];
    const { duration, ease, release, releaseEase, innerRatio } = motion.magnetic;
    const abort = new AbortController();

    const move = (element, x, y) => gsap.to(element, { x, y, duration, ease, overwrite: 'auto' });

    wrapper.addEventListener(
      'pointermove',
      (event) => {
        const box = wrapper.getBoundingClientRect();
        const x = ((event.clientX - box.left) / box.width - 0.5) * strength;
        const y = ((event.clientY - box.top) / box.height - 0.5) * strength;
        move(target, x, y);
        if (inner) move(inner, x * innerRatio, y * innerRatio);
      },
      { signal: abort.signal },
    );
    wrapper.addEventListener(
      'pointerleave',
      () => gsap.to(moving, { x: 0, y: 0, duration: release, ease: releaseEase, overwrite: 'auto' }),
      { signal: abort.signal },
    );

    return () => {
      abort.abort();
      gsap.killTweensOf(moving);
      gsap.set(moving, { clearProps: 'transform' });
    };
  }, [enabled, strength]);

  return (
    <span ref={ref} className={styles.wrapper}>
      {children}
    </span>
  );
}
