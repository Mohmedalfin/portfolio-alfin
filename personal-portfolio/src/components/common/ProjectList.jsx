import { paths } from '../../config/routes.js';
import TransitionLink from '../motion/TransitionLink.jsx';
import ResponsiveImage from './ResponsiveImage.jsx';
import styles from './ProjectList.module.css';

/**
 * Ruled rows on a wide screen with a mouse; cards with a cover image everywhere else.
 * The covers are lazy, so they are not downloaded while the row layout hides them.
 */
export default function ProjectList({ projects, headingLevel = 'h3' }) {
  const Title = headingLevel;

  return (
    <ul className={styles.list}>
      {projects.map((project) => (
        <li key={project.slug} className={styles.item}>
          <TransitionLink to={paths.project(project.slug)} className={styles.link}>
            <span className={styles.media} style={{ background: project.theme.background }}>
              <ResponsiveImage image={{ ...project.cover, alt: '' }} />
            </span>
            <Title className={styles.title}>{project.title}</Title>
            <span className={`meta ${styles.meta}`}>
              {project.category} · {project.year}
            </span>
          </TransitionLink>
        </li>
      ))}
    </ul>
  );
}
