import ProjectList from '../../components/common/ProjectList.jsx';
import PillButton from '../../components/ui/PillButton.jsx';
import SectionLabel from '../../components/ui/SectionLabel.jsx';
import { paths } from '../../config/routes.js';
import styles from './FeaturedWork.module.css';

export default function FeaturedWork({ projects, total, label, action }) {
  return (
    <section className="container">
      <SectionLabel className={styles.label}>{label}</SectionLabel>
      <ProjectList projects={projects} />
      <div className={styles.more}>
        <PillButton to={paths.work} count={total}>
          {action}
        </PillButton>
      </div>
    </section>
  );
}
