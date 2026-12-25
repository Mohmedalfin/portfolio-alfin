import { useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import { gsap } from '../../animations/gsap.js';
import { motion } from '../../config/motion.js';
import styles from './PageCurtain.module.css';

/**
 * The dark sheet used by both the intro and page transitions. It only moves transforms.
 * It has no state of its own; MotionProvider drives it through `ref`.
 */
export default function PageCurtain({ ref, initiallyCovered }) {
  const rootRef = useRef(null);
  const topRef = useRef(null);
  const bottomRef = useRef(null);
  const labelRef = useRef(null);
  const timeline = useRef(null);
  const startCovered = useRef(initiallyCovered);

  useLayoutEffect(() => {
    if (!startCovered.current) return;
    gsap.set(rootRef.current, { visibility: 'visible', yPercent: 0 });
    gsap.set(topRef.current, { scaleY: 0 });
  }, []);

  useEffect(() => () => timeline.current?.kill(), []);

  useImperativeHandle(ref, () => {
    const setLabel = (text) => {
      labelRef.current.textContent = text;
    };
    const parts = () => [rootRef.current, topRef.current, bottomRef.current, labelRef.current];
    const restart = (vars) => {
      timeline.current?.kill();
      timeline.current = gsap.timeline(vars);
      return timeline.current;
    };
    const hide = () => gsap.set(parts(), { clearProps: 'all' });
    const run = (build) =>
      new Promise((resolve) => {
        build(restart({ onComplete: resolve, onInterrupt: resolve }));
      });

    return {
      cover({ label, fade }) {
        setLabel(label);
        const { cover, coverEase, hold, labelIn, reducedFade } = motion.transition;
        return run((tl) => {
          tl.set(rootRef.current, { visibility: 'visible' });
          if (fade) {
            tl.set([topRef.current, bottomRef.current], { scaleY: 0 });
            tl.fromTo(rootRef.current, { opacity: 0 }, { opacity: 1, duration: reducedFade });
            return;
          }
          tl.fromTo(rootRef.current, { yPercent: 110 }, { yPercent: 0, duration: cover, ease: coverEase })
            .fromTo(topRef.current, { scaleY: 1 }, { scaleY: 0, duration: cover, ease: coverEase }, 0)
            .set(bottomRef.current, { scaleY: 1 })
            .fromTo(
              labelRef.current,
              { opacity: 0, y: labelIn.y },
              { opacity: 1, y: 0, duration: labelIn.duration },
              cover - labelIn.lead,
            )
            .to({}, { duration: hold });
        });
      },

      reveal({ fade }) {
        const { reveal, revealEase, reducedFade } = motion.transition;
        return run((tl) => {
          if (fade) tl.to(rootRef.current, { opacity: 0, duration: reducedFade });
          else {
            tl.to(rootRef.current, { yPercent: -100, duration: reveal, ease: revealEase })
              .to(bottomRef.current, { scaleY: 0, duration: reveal, ease: revealEase }, 0);
          }
          tl.add(hide);
        });
      },

      /** First visit: cycle through the words, then lift. Returns the timeline so it can be skipped. */
      intro({ words, onReveal, onDone }) {
        const { word, singleWord, reveal, ease } = motion.preloader;
        const each = words.length > 1 ? word : singleWord;
        const lift = words.length * each;
        const tl = restart({ onComplete: onDone });
        words.forEach((text, index) => tl.call(setLabel, [text], index * each));
        tl.set(bottomRef.current, { scaleY: 1 }, lift)
          .call(onReveal, [], lift)
          .to(rootRef.current, { yPercent: -100, duration: reveal, ease }, lift)
          .to(bottomRef.current, { scaleY: 0, duration: reveal, ease }, lift)
          .add(hide);
        return tl;
      },
    };
  }, []);

  return (
    <div ref={rootRef} className={styles.curtain} aria-hidden="true">
      <svg ref={topRef} className={styles.top} viewBox="0 0 100 10" preserveAspectRatio="none">
        <path d="M0 10Q50 -10 100 10Z" />
      </svg>
      <p ref={labelRef} className={styles.label} />
      <svg ref={bottomRef} className={styles.bottom} viewBox="0 0 100 10" preserveAspectRatio="none">
        <path d="M0 0Q50 20 100 0Z" />
      </svg>
    </div>
  );
}
