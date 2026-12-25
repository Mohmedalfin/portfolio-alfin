import portrait from '../assets/images/portrait.webp';
import avif640 from '../assets/images/portrait-640.avif';
import avif960 from '../assets/images/portrait-960.avif';
import avif1284 from '../assets/images/portrait-1284.avif';
import webp640 from '../assets/images/portrait-640.webp';
import webp960 from '../assets/images/portrait-960.webp';

// The name and portrait are real. Everything else is placeholder content: replace before publishing.
export const profile = {
  name: 'Muhammad Alfin Maulana',
  shortName: 'Alfin Maulana',
  role: 'Backend Developer',
  headline: 'I build the quiet systems that keep products running.',
  intro: 'Placeholder introduction: APIs, queues and data models designed to stay readable as they grow.',
  location: 'Bandung, Indonesia',
  timezone: 'Asia/Jakarta',
  availability: 'Open to new work',
  email: 'halo@example.com',
  portrait: {
    src: portrait,
    alt: 'Portrait of Muhammad Alfin Maulana',
    width: 1284,
    height: 1225,
    // Smaller copies of the same crop, most efficient format first.
    sources: [
      { type: 'image/avif', srcSet: `${avif640} 640w, ${avif960} 960w, ${avif1284} 1284w` },
      { type: 'image/webp', srcSet: `${webp640} 640w, ${webp960} 960w, ${portrait} 1284w` },
    ],
  },
  preloaderWords: ['Request', 'Queue', 'Deploy', 'Hello'],
};
