import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../animations/gsap.js';
import { motion } from '../../config/motion.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import styles from './Marquee.module.css';

const COPIES = [0, 1, 2];

/**
 * An endless line of text that drifts left, and right while the visitor scrolls up.
 * Decorative: whatever it says must also exist as ordinary text.
 */
export default function Marquee({ text, className = '' }) {
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return undefined;

    const track = trackRef.current;
    const setX = gsap.quickSetter(track, 'x', 'px');
    const state = { direction: 1 };
    let width = track.firstElementChild.offsetWidth;
    let x = 0;
    let visible = true;

    // gsap.ticker pauses with the tab; the observer stops the work once it is out of view.
    const tick = (time, delta) => {
      if (!visible || !width) return;
      x = gsap.utils.wrap(-width, 0, x - (motion.marquee.speed * state.direction * delta) / 1000);
      setX(x);
    };
    gsap.ticker.add(tick);

    let heading = 1;
    const scroll = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: ({ direction }) => {
        if (direction === heading) return;
        heading = direction;
        gsap.to(state, { direction, duration: motion.marquee.turn, overwrite: true });
      },
    });
    const resize = new ResizeObserver(() => {
      width = track.firstElementChild.offsetWidth;
    });
    resize.observe(track.firstElementChild);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    intersection.observe(rootRef.current);

    return () => {
      gsap.ticker.remove(tick);
      gsap.killTweensOf(state);
      scroll.kill();
      resize.disconnect();
      intersection.disconnect();
      gsap.set(track, { clearProps: 'transform' });
    };
  }, [reducedMotion]);

  return (
    <div ref={rootRef} className={`${styles.marquee} ${className}`} aria-hidden="true">
      <div ref={trackRef} className={styles.track}>
        {COPIES.map((copy) => (
          <span key={copy} className={styles.item}>
            {text}
            <span className={styles.separator}>—</span>
          </span>
        ))}
      </div>
    </div>
  );
}
