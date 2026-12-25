import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { gsap } from '../../animations/gsap.js';
import { motion } from '../../config/motion.js';
import { useMotion } from '../../hooks/useMotion.js';
import styles from './ProjectPointer.module.css';

/**
 * What trails the pointer over a project list: a badge, and in the row layout the cover of the
 * project underneath. Items are marked with `data-project-index`. Moves without re-rendering.
 */
export default function ProjectPointer({ listRef, projects, preview, label }) {
  const { covered, menuOpen } = useMotion();
  const previewRef = useRef(null);
  const stripRef = useRef(null);
  const badgeRef = useRef(null);
  const [near, setNear] = useState(false);
  const active = !covered && !menuOpen;

  // Covers are requested as the list approaches, well before the first hover.
  useEffect(() => {
    if (!preview || near) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setNear(true),
      { rootMargin: '50% 0px' },
    );
    observer.observe(listRef.current);
    return () => observer.disconnect();
  }, [listRef, preview, near]);

  useEffect(() => {
    if (!active) return undefined;

    const list = listRef.current;
    const image = preview ? previewRef.current : null;
    const badge = badgeRef.current;
    const strip = stripRef.current;
    const followers = image ? [image, badge] : [badge];
    const { follow, badge: badgeFollow, appear, slide, ease, slideEase } = motion.preview;
    const abort = new AbortController();
    const listening = { signal: abort.signal, passive: true };

    gsap.set(followers, { xPercent: -50, yPercent: -50, scale: 0, autoAlpha: 0 });
    // `killTweensOf` leaves quickTo tweens behind, so each one is kept and killed by hand.
    const movers = [];
    const quick = (element, property, duration) => {
      const mover = gsap.quickTo(element, property, { duration, ease });
      movers.push(mover);
      return mover;
    };
    const move = {
      image: image && [quick(image, 'x', follow), quick(image, 'y', follow)],
      badge: [quick(badge, 'x', badgeFollow), quick(badge, 'y', badgeFollow)],
    };

    // `mode` is what summoned the followers, which decides how scrolling updates them.
    let mode = null;
    let pointer = null;
    const shown = new Set();

    const reveal = (element, visible) => {
      if (shown.has(element) === visible) return;
      if (visible) shown.add(element);
      else shown.delete(element);
      gsap.to(element, { scale: visible ? 1 : 0, autoAlpha: visible ? 1 : 0, duration: appear, ease });
    };

    const place = (element, mover, x, y) => {
      // Appear where asked rather than flying in from the last position.
      if (!shown.has(element)) {
        gsap.set(element, { x, y });
        mover[0](x, x);
        mover[1](y, y);
      } else {
        mover[0](x);
        mover[1](y);
      }
    };

    const select = (item) => {
      if (!image) return;
      const index = Number(item.dataset.projectIndex);
      const vars = { yPercent: -100 * index, duration: slide, ease: slideEase, overwrite: true };
      if (shown.has(image)) gsap.to(strip, vars);
      else gsap.set(strip, { yPercent: -100 * index });
    };

    const hide = () => {
      mode = null;
      followers.forEach((element) => reveal(element, false));
    };

    const itemAt = (target) => {
      const item = target?.closest?.('[data-project-index]');
      return item && list.contains(item) ? item : null;
    };

    const followPointer = (item) => {
      if (!item) {
        hide();
        return;
      }
      mode = 'mouse';
      const [x, y] = pointer;
      select(item);
      if (image) {
        place(image, move.image, x, y);
        reveal(image, true);
      }
      place(badge, move.badge, x, y);
      reveal(badge, true);
    };

    // Keyboard focus shows the cover at a fixed spot in the row, without the badge.
    const followFocus = (item) => {
      const box = item?.getBoundingClientRect();
      if (!image || !box || box.bottom < 0 || box.top > window.innerHeight) {
        hide();
        return;
      }
      mode = 'keyboard';
      select(item);
      reveal(badge, false);
      place(image, move.image, box.left + box.width * 0.62, box.top + box.height / 2);
      reveal(image, true);
    };

    list.addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType !== 'mouse') return;
        pointer = [event.clientX, event.clientY];
        followPointer(itemAt(event.target));
      },
      listening,
    );
    list.addEventListener(
      'pointerleave',
      () => {
        pointer = null;
        hide();
      },
      listening,
    );
    list.addEventListener(
      'focusin',
      (event) => event.target.matches(':focus-visible') && followFocus(itemAt(event.target)),
      listening,
    );
    list.addEventListener(
      'focusout',
      (event) => mode === 'keyboard' && !list.contains(event.relatedTarget) && hide(),
      listening,
    );
    // The page moves under a resting pointer, so look again at what is there.
    window.addEventListener(
      'scroll',
      () => {
        if (mode === 'keyboard') followFocus(itemAt(document.activeElement));
        else if (pointer) followPointer(itemAt(document.elementFromPoint(...pointer)));
      },
      listening,
    );

    return () => {
      abort.abort();
      movers.forEach((mover) => mover.tween.kill());
      gsap.killTweensOf([...followers, strip].filter(Boolean));
      gsap.set(followers, { autoAlpha: 0 });
    };
  }, [listRef, projects, preview, active]);

  return createPortal(
    <div aria-hidden="true">
      {preview && (
        <div ref={previewRef} className={styles.preview}>
          <div ref={stripRef} className={styles.strip}>
            {projects.map((project) => (
              <div key={project.slug} className={styles.slide} style={{ background: project.theme.background }}>
                {near && (
                  <img
                    src={project.cover.src}
                    alt=""
                    width={project.cover.width}
                    height={project.cover.height}
                    fetchPriority="low"
                    decoding="async"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      )}
      <div ref={badgeRef} className={`${styles.badge} ${preview ? '' : styles.large}`}>
        {label}
      </div>
    </div>,
    document.body,
  );
}
