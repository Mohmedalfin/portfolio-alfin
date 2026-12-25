// Lazy page chunks, shared by the router and by transitions that fetch them early.
export const pages = {
  work: () => import('../pages/Work/WorkPage.jsx'),
  project: () => import('../pages/ProjectDetail/ProjectDetailPage.jsx'),
  about: () => import('../pages/About/AboutPage.jsx'),
  contact: () => import('../pages/Contact/ContactPage.jsx'),
};

export function preloadPage(pathname) {
  const [section, slug] = pathname.split('/').filter(Boolean);
  const load = section === 'work' && slug ? pages.project : pages[section];
  // A failed fetch surfaces again, with error handling, when the router navigates.
  load?.().catch(() => {});
}
