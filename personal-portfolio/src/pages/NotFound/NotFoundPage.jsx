import { useRouteLoaderData } from 'react-router';
import PageMeta from '../../components/common/PageMeta.jsx';
import PillButton from '../../components/ui/PillButton.jsx';
import RoundButton from '../../components/ui/RoundButton.jsx';
import { paths } from '../../config/routes.js';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  const { copy } = useRouteLoaderData('root');
  const { notFound } = copy;

  return (
    <div className={`container section ${styles.page}`}>
      <PageMeta title={notFound.title} description={notFound.body} noindex />
      <p className="meta" data-enter>
        {notFound.code}
      </p>
      <h1 className={styles.title} data-enter>
        {notFound.title}
      </h1>
      <p data-enter>{notFound.body}</p>
      <div className={styles.actions} data-enter>
        <RoundButton to={paths.home}>{notFound.back}</RoundButton>
        <PillButton to={paths.work}>{copy.actions.allWork}</PillButton>
      </div>
    </div>
  );
}
