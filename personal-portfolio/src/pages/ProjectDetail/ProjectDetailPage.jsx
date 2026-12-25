import { useLoaderData } from 'react-router';
import PageTitle from '../../components/common/PageTitle.jsx';
import ResponsiveImage from '../../components/common/ResponsiveImage.jsx';
import TransitionLink from '../../components/motion/TransitionLink.jsx';
import { paths } from '../../config/routes.js';
import styles from './ProjectDetailPage.module.css';

export default function ProjectDetailPage() {
  const { copy, project, next } = useLoaderData();

  return (
    <article className="container section">
      <PageTitle title={project.title} />
      <h1 data-enter>{project.title}</h1>
      <p data-enter>{project.summary}</p>
      <p className="meta" data-enter>
        {project.category} · {project.role} · {project.year}
      </p>
      <div className={styles.media} data-enter>
        {project.gallery.map((image) => (
          <ResponsiveImage key={image.src} image={image} />
        ))}
      </div>
      <p>
        {copy.headings.next}: <TransitionLink to={paths.project(next.slug)}>{next.title}</TransitionLink>
      </p>
    </article>
  );
}
