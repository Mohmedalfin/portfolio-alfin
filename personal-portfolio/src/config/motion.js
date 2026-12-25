// Every value GSAP and Lenis use. CSS transition values live in styles/tokens.css.
export const motion = {
  scroll: { lerp: 0.1 },
  preloader: { word: 0.14, singleWord: 0.35, reveal: 0.6, ease: 'power4.inOut' },
  transition: {
    cover: 0.3,
    coverEase: 'power3.in',
    hold: 0.03,
    // The destination name rises in just before the curtain has closed.
    labelIn: { y: 30, duration: 0.2, lead: 0.1 },
    reveal: 0.4,
    revealEase: 'power3.out',
    reducedFade: 0.08,
    timeout: 8,
  },
  entrance: { y: 60, duration: 1, stagger: 0.06, ease: 'expo.out' },
  // A pointer at the edge moves the target by half the strength.
  magnetic: {
    strength: 40,
    innerRatio: 0.5,
    duration: 0.6,
    ease: 'power4.out',
    release: 0.9,
    releaseEase: 'elastic.out(1, 0.4)',
  },
  buttonFill: { duration: 0.6, ease: 'power2.inOut' },
  menuToggle: { revealAfter: 0.3 },
  // Scroll-triggered reveals.
  words: { duration: 1, stagger: 0.012, ease: 'power3.out', start: 'top 90%' },
  fade: { y: 32, duration: 1.4, ease: 'expo.out', start: 'top 95%' },
  // Pixels per second; `turn` is how long a change of direction takes.
  marquee: { speed: 116, turn: 0.6 },
  // Parallax tied to the scroll position, so it has a distance but no duration.
  scrub: {
    ease: 'none',
    heroPhoto: { from: { yPercent: 0 }, to: { yPercent: 18 } },
    heroRole: { from: { y: 0 }, to: { y: -80 } },
    heroArrow: { from: { rotate: 0 }, to: { rotate: 90 } },
    cover: { from: { y: -40 }, to: { y: 40 } },
    // A little larger than its frame, so it can drift without showing an edge.
    photo: { from: { yPercent: -5, scale: 1.12 }, to: { yPercent: 5, scale: 1.12 } },
  },
  // Followers of the pointer over a project list. The badge arrives before the image.
  preview: { follow: 0.55, badge: 0.3, appear: 0.4, slide: 0.6, ease: 'power3.out', slideEase: 'power2.inOut' },
  // Replacing one set of results with another.
  swap: { out: 0.25, outEase: 'power1.in', in: 0.8, y: 40, ease: 'expo.out' },
};
