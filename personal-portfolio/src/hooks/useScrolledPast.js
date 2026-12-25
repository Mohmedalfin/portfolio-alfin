import { useCallback, useSyncExternalStore } from 'react';

function subscribe(onChange) {
  window.addEventListener('scroll', onChange, { passive: true });
  window.addEventListener('resize', onChange);
  return () => {
    window.removeEventListener('scroll', onChange);
    window.removeEventListener('resize', onChange);
  };
}

/** True once the page is scrolled further than `ratio` viewport heights. */
export function useScrolledPast(ratio) {
  const getSnapshot = useCallback(() => window.scrollY > window.innerHeight * ratio, [ratio]);
  return useSyncExternalStore(subscribe, getSnapshot);
}
