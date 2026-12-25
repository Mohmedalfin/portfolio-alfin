import { paths } from '../../config/routes.js';
import CurveEdge from '../motion/CurveEdge.jsx';
import TransitionLink from '../motion/TransitionLink.jsx';
import PillButton from '../ui/PillButton.jsx';
import styles from './NextProject.module.css';

/** Closes a case study: the next one peeks over a line, and the full list is one step away. */
export default function NextProject({ project, label, all, total }) {
  return (
    <nav className={styles.next} aria-label={label}>
      <CurveEdge />
      <div className={`container ${styles.content}`}>
        <TransitionLink to={paths.project(project.slug)} className={styles.link}>
          <span className={`meta ${styles.label}`}>{label}</span>
          <h2 className={styles.title}>{project.title}</h2>
          <span className={styles.peek}>
            <span className={styles.thumb} style={{ background: project.theme.background }}>
              <img src={project.cover.src} alt="" width={project.cover.width} height={project.cover.height} loading="lazy" />
            </span>
          </span>
        </TransitionLink>
        <PillButton to={paths.work} count={total} onInk>
          {all}
        </PillButton>
      </div>
    </nav>
  );
}
