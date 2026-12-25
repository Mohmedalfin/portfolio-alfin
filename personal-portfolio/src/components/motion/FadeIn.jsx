import { useRef } from 'react';
import { gsap, useGSAP } from '../../animations/gsap.js';
import { motion } from '../../config/motion.js';
import { useMotion } from '../../hooks/useMotion.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

/** Raises its content once it scrolls into view, after the curtain has opened. */
export default function FadeIn({ className, children }) {
  const ref = useRef(null);
  const { covered } = useMotion();
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;
      const { y, duration, ease, start } = motion.fade;
      const hidden = { y, opacity: 0 };
      if (covered) {
        gsap.set(ref.current, hidden);
        return;
      }
      gsap.fromTo(ref.current, hidden, {
        y: 0,
        opacity: 1,
        duration,
        ease,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: ref.current, start, once: true },
      });
    },
    { dependencies: [covered, reducedMotion], revertOnUpdate: true },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
