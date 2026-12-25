import { Link, useLoaderData } from 'react-router';
import PageTitle from '../../components/common/PageTitle.jsx';
import ResponsiveImage from '../../components/common/ResponsiveImage.jsx';
import { paths } from '../../config/routes.js';
import styles from './ProjectDetailPage.module.css';

export default function ProjectDetailPage() {
  const { copy, project, next } = useLoaderData();

  return (
    <article className="container section">
      <PageTitle title={project.title} />
      <h1>{project.title}</h1>
      <p>{project.summary}</p>
      <p className="meta">
        {project.category} · {project.role} · {project.year}
      </p>
      <div className={styles.media}>
        {project.gallery.map((image) => (
          <ResponsiveImage key={image.src} image={image} />
        ))}
      </div>
      <p>
        {copy.headings.next}: <Link to={paths.project(next.slug)}>{next.title}</Link>
      </p>
    </article>
  );
}
