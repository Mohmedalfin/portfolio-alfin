import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import RootLayout from './layouts/RootLayout.jsx';
import HomePage from './pages/Home/HomePage.jsx';
import NotFoundPage from './pages/NotFound/NotFoundPage.jsx';
import RouteError from './pages/NotFound/RouteError.jsx';
import {
  getAbout,
  getFeaturedProjects,
  getNextProject,
  getProject,
  getProjects,
  getSite,
} from './services/content.js';

// Loaders stay outside the lazy chunks so data and code are fetched in parallel.
const lazyPage = (load) => async () => ({ Component: (await load()).default });

async function homeLoader() {
  const [site, projects] = await Promise.all([getSite(), getFeaturedProjects()]);
  return { ...site, projects };
}

async function workLoader() {
  const [site, projects] = await Promise.all([getSite(), getProjects()]);
  return { ...site, projects };
}

async function projectLoader({ params }) {
  const project = await getProject(params.slug);
  if (!project) throw new Response('Project not found', { status: 404 });
  const [site, next] = await Promise.all([getSite(), getNextProject(params.slug)]);
  return { ...site, project, next };
}

async function aboutLoader() {
  const [site, about] = await Promise.all([getSite(), getAbout()]);
  return { ...site, about };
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
            { index: true, loader: homeLoader, Component: HomePage },
            {
              path: 'work',
              loader: workLoader,
              lazy: lazyPage(() => import('./pages/Work/WorkPage.jsx')),
            },
            {
              path: 'work/:slug',
              loader: projectLoader,
              lazy: lazyPage(() => import('./pages/ProjectDetail/ProjectDetailPage.jsx')),
            },
            {
              path: 'about',
              loader: aboutLoader,
              lazy: lazyPage(() => import('./pages/About/AboutPage.jsx')),
            },
            {
              path: 'contact',
              loader: getSite,
              lazy: lazyPage(() => import('./pages/Contact/ContactPage.jsx')),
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
