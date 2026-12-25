import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Lets development tools count tweens and triggers; removed from production builds.
if (import.meta.env.DEV) window.__motion = { gsap, ScrollTrigger };

export { gsap, ScrollTrigger };
