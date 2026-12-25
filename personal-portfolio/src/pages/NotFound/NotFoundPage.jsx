import { useRouteLoaderData } from 'react-router';
import PageTitle from '../../components/common/PageTitle.jsx';
import RoundButton from '../../components/ui/RoundButton.jsx';
import { paths } from '../../config/routes.js';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  const { notFound } = useRouteLoaderData('root').copy;

  return (
    <div className={`container section ${styles.page}`}>
      <PageTitle title={notFound.title} />
      <h1 data-enter>{notFound.title}</h1>
      <p data-enter>{notFound.body}</p>
      <div data-enter>
        <RoundButton to={paths.home}>{notFound.back}</RoundButton>
      </div>
    </div>
  );
}
