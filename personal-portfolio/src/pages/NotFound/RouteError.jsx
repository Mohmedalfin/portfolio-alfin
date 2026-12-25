import { isRouteErrorResponse, useRouteError, useRouteLoaderData } from 'react-router';
import NotFoundPage from './NotFoundPage.jsx';

export default function RouteError() {
  const error = useRouteError();
  const site = useRouteLoaderData('root');

  if (site && isRouteErrorResponse(error) && error.status === 404) return <NotFoundPage />;

  return (
    <div className="container section" role="alert">
      <h1>Something went wrong</h1>
      <p>
        <a href={import.meta.env.BASE_URL}>Reload the site</a>
      </p>
    </div>
  );
}
