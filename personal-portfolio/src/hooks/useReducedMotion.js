import { media } from '../config/media.js';
import { useMediaQuery } from './useMediaQuery.js';

export function useReducedMotion() {
  return useMediaQuery(media.reducedMotion);
}
