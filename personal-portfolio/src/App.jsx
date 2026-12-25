import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { pages } from './config/pages.js';
import RootLayout from './layouts/RootLayout.jsx';
import HomePage from './pages/Home/HomePage.jsx';
import NotFoundPage from './pages/NotFound/NotFoundPage.jsx';
import RouteError from './pages/NotFound/RouteError.jsx';
import {
  getAbout,
  getCategories,
  getFeaturedProjects,
  getNextProject,
  getProject,
  getProjects,
  getSite,
} from './services/content.js';

// Loaders stay outside the lazy chunks so data and code are fetched in parallel.
const lazyPage = (load) => async () => ({ Component: (await load()).default });

async function homeLoader() {
  const [site, projects, all, about] = await Promise.all([
    getSite(),
    getFeaturedProjects(),
    getProjects(),
    getAbout(),
  ]);
  return { ...site, projects, total: all.length, about };
}

async function workLoader() {
  const [site, projects, categories] = await Promise.all([getSite(), getProjects(), getCategories()]);
  return { ...site, projects, categories };
}

async function projectLoader({ params }) {
  const project = await getProject(params.slug);
  if (!project) throw new Response('Project not found', { status: 404 });
  const [site, next, all] = await Promise.all([getSite(), getNextProject(params.slug), getProjects()]);
  return { ...site, project, next, total: all.length };
}

async function aboutLoader() {
  const [site, about, projects] = await Promise.all([getSite(), getAbout(), getProjects()]);
  return { ...site, about, projects };
}

const router = createBrowserRouter(
  [
    {
      id: 'root',
      path: '/',
      loader: getSite,
      Component: RootLayout,
      ErrorBoundary: RouteError,
      HydrateFallback: () => null,
      children: [
        {
          // Errors below this route keep the layout around them.
          ErrorBoundary: RouteError,
          children: [
            // `overlayHeader` lays the header over a dark top; `footer` closes the page.
            {
              index: true,
              loader: homeLoader,
              Component: HomePage,
              handle: { overlayHeader: true, footer: true },
            },
            {
              path: 'work',
              loader: workLoader,
              lazy: lazyPage(pages.work),
              handle: { footer: true },
            },
            {
              path: 'work/:slug',
              loader: projectLoader,
              lazy: lazyPage(pages.project),
              // The page ends with the next project, so the footer is only its closing bar.
              handle: { footer: 'bar' },
            },
            {
              path: 'about',
              loader: aboutLoader,
              lazy: lazyPage(pages.about),
              handle: { footer: true },
            },
            {
              path: 'contact',
              loader: getSite,
              lazy: lazyPage(pages.contact),
              handle: { overlayHeader: true, footer: 'bar' },
            },
            { path: '*', Component: NotFoundPage },
          ],
        },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
);

export default function App() {
  return <RouterProvider router={router} />;
}
