import FadeIn from '../../components/motion/FadeIn.jsx';
import PillButton from '../../components/ui/PillButton.jsx';
import SectionLabel from '../../components/ui/SectionLabel.jsx';
import { paths } from '../../config/routes.js';
import styles from './AboutPreview.module.css';

export default function AboutPreview({ lead, services, skills, label, action }) {
  return (
    <section className="container section grid">
      <SectionLabel className={styles.label}>{label}</SectionLabel>
      <FadeIn className={styles.body}>
        <p className={styles.lead}>{lead}</p>
        <dl className={styles.services}>
          {services.map((service) => (
            <div key={service.title} className={styles.service}>
              <dt className={styles.name}>{service.title}</dt>
              <dd>{service.description}</dd>
            </div>
          ))}
        </dl>
        <p className="meta">
          {skills.flatMap((group) => group.items.map((item) => item.name)).join(' · ')}
        </p>
        <PillButton to={paths.about}>{action}</PillButton>
      </FadeIn>
    </section>
  );
}
