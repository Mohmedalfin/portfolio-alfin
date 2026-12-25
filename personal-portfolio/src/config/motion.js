// Every value GSAP and Lenis use. CSS transition values live in styles/tokens.css.
export const motion = {
  scroll: { lerp: 0.1 },
  preloader: { word: 0.14, singleWord: 0.35, reveal: 0.6, ease: 'power4.inOut' },
  transition: {
    cover: 0.3,
    coverEase: 'power3.in',
    hold: 0.1,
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
};
