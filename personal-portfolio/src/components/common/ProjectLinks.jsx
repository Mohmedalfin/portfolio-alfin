import { paths } from '../../config/routes.js';
import TransitionLink from '../motion/TransitionLink.jsx';
import styles from './ProjectLinks.module.css';

// Plain list used by the page skeletons; Phase 03 turns it into ProjectList.
export default function ProjectLinks({ projects }) {
  return (
    <ul className={styles.list} data-enter>
      {projects.map((project) => (
        <li key={project.slug} className={styles.item}>
          <TransitionLink to={paths.project(project.slug)} className={styles.link}>
            <span>{project.title}</span>
            <span className="meta">
              {project.category} · {project.year}
            </span>
          </TransitionLink>
        </li>
      ))}
    </ul>
  );
}
