import { useRef } from 'react';
import { gsap, useGSAP } from '../../animations/gsap.js';
import { motion } from '../../config/motion.js';
import { useMotion } from '../../hooks/useMotion.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import styles from './WordReveal.module.css';

/** A sentence that rises word by word. Screen readers get it as one piece of text. */
export default function WordReveal({ as: Component = 'p', text, className }) {
  const ref = useRef(null);
  const { covered } = useMotion();
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;
      const words = ref.current.querySelectorAll('[data-word]');
      const hidden = { yPercent: 110 };
      if (covered) {
        gsap.set(words, hidden);
        return;
      }
      const { duration, stagger, ease, start } = motion.words;
      gsap.fromTo(words, hidden, {
        yPercent: 0,
        duration,
        stagger,
        ease,
        clearProps: 'transform',
        scrollTrigger: { trigger: ref.current, start, once: true },
      });
    },
    { scope: ref, dependencies: [covered, reducedMotion, text], revertOnUpdate: true },
  );

  return (
    <Component ref={ref} className={className}>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, index) => (
          // A real space between the masks lets the line wrap.
          <span key={`${word}-${index}`}>
            <span className={styles.mask}>
              <span className={styles.word} data-word>
                {word}
              </span>
            </span>{' '}
          </span>
        ))}
      </span>
    </Component>
  );
}
