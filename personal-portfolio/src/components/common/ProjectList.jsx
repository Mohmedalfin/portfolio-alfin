import { useRef } from 'react';
import { useRouteLoaderData } from 'react-router';
import { media } from '../../config/media.js';
import { paths } from '../../config/routes.js';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import ProjectPointer from '../motion/ProjectPointer.jsx';
import TransitionLink from '../motion/TransitionLink.jsx';
import ResponsiveImage from './ResponsiveImage.jsx';
import styles from './ProjectList.module.css';

/**
 * Ruled rows on a wide screen with a mouse; cards with a cover image everywhere else, or
 * everywhere when `view` is "grid". The card covers are lazy, so rows do not download them.
 */
export default function ProjectList({ projects, headingLevel = 'h3', view = 'list', detailed = false }) {
  const Title = headingLevel;
  const listRef = useRef(null);
  const { copy } = useRouteLoaderData('root');
  const finePointer = useMediaQuery(media.finePointer);
  const desktop = useMediaQuery(media.desktop);
  const reducedMotion = useReducedMotion();
  const rows = view === 'list' && desktop && finePointer;

  return (
    <>
      <ul ref={listRef} className={styles.list} data-view={view} data-detailed={detailed || undefined}>
        {projects.map((project, index) => (
          <li key={project.slug} className={styles.item} data-project-index={index}>
            <TransitionLink to={paths.project(project.slug)} className={styles.link}>
              <span className={styles.media} style={{ background: project.theme.background }}>
                <ResponsiveImage image={{ ...project.cover, alt: '' }} />
              </span>
              <Title className={styles.title}>{project.title}</Title>
              <span className={`meta ${styles.meta}`}>
                <span>{project.category}</span>
                {detailed && <span className={styles.role}>{project.role}</span>}
                <span>{project.year}</span>
              </span>
            </TransitionLink>
          </li>
        ))}
      </ul>
      {finePointer && !reducedMotion && (
        <ProjectPointer listRef={listRef} projects={projects} preview={rows} label={copy.actions.view} />
      )}
    </>
  );
}
