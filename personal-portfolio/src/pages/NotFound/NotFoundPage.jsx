import { Link, useRouteLoaderData } from 'react-router';
import PageTitle from '../../components/common/PageTitle.jsx';
import { paths } from '../../config/routes.js';

export default function NotFoundPage() {
  const { notFound } = useRouteLoaderData('root').copy;

  return (
    <div className="container section">
      <PageTitle title={notFound.title} />
      <h1>{notFound.title}</h1>
      <p>{notFound.body}</p>
      <Link to={paths.home}>{notFound.back}</Link>
    </div>
  );
}
