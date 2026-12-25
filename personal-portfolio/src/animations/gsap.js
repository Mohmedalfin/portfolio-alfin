import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Late web fonts change text heights, so trigger positions are measured again.
document.fonts?.ready.then(() => ScrollTrigger.refresh());

// Lets development tools count tweens and triggers; removed from production builds.
if (import.meta.env.DEV) window.__motion = { gsap, ScrollTrigger };

export { gsap, ScrollTrigger, useGSAP };
