import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsap.js';
import { media } from '../../config/media.js';
import { motion } from '../../config/motion.js';
import Magnetic from '../motion/Magnetic.jsx';
import TransitionLink from '../motion/TransitionLink.jsx';
import styles from './RoundButton.module.css';

/** Circular action: a link when `to` is given, otherwise a button. The fill enters from below and leaves upwards. */
export default function RoundButton({ to, size = 'large', className = '', children, ...props }) {
  const fillRef = useRef(null);

  useEffect(() => {
    const fill = fillRef.current;
    return () => gsap.killTweensOf(fill);
  }, []);

  // `y: 0` clears the pixel offset GSAP reads from the CSS transform.
  const slide = (from, target) => {
    const duration = window.matchMedia(media.reducedMotion).matches ? 0 : motion.buttonFill.duration;
    const vars = { y: 0, yPercent: target, duration, ease: motion.buttonFill.ease, overwrite: true };
    if (from === null) gsap.to(fillRef.current, vars);
    else gsap.fromTo(fillRef.current, { y: 0, yPercent: from }, vars);
  };
  const enter = () => slide(101, 0);
  const leave = () => slide(null, -101);

  const Component = to ? TransitionLink : 'button';

  return (
    <Magnetic>
      <Component
        {...(to ? { to } : { type: 'button' })}
        {...props}
        className={`${styles.button} ${styles[size]} ${className}`}
        onPointerEnter={(event) => event.pointerType === 'mouse' && enter()}
        onPointerLeave={(event) => event.pointerType === 'mouse' && leave()}
        onFocus={(event) => event.target.matches(':focus-visible') && enter()}
        onBlur={leave}
      >
        <span ref={fillRef} className={styles.fill} aria-hidden="true" />
        <span className={styles.content} data-magnetic-inner>
          {children}
        </span>
      </Component>
    </Magnetic>
  );
}
