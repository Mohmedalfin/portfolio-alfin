import { useRef } from 'react';
import { gsap, useGSAP } from '../../animations/gsap.js';
import { motion } from '../../config/motion.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

/**
 * Ties a transform to the scroll position: parallax, rotation, flattening curves.
 * `from` and `to` are read when the element mounts, so pass constants or functions.
 */
export default function Scrub({ from, to, start = 'top bottom', end = 'bottom top', className, children, ...props }) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;
      // The wrapper stays still so the trigger does not measure its own movement.
      gsap.fromTo(ref.current.firstElementChild, from, {
        ...to,
        ease: motion.scrub.ease,
        scrollTrigger: { trigger: ref.current, start, end, scrub: true, invalidateOnRefresh: true },
      });
    },
    { dependencies: [reducedMotion], revertOnUpdate: true },
  );

  return (
    <div ref={ref} className={className} {...props}>
      <div>{children}</div>
    </div>
  );
}
