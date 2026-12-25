import { useLoaderData } from 'react-router';
import Gallery from '../../components/common/Gallery.jsx';
import LabelledSection from '../../components/common/LabelledSection.jsx';
import NextProject from '../../components/common/NextProject.jsx';
import PageMeta from '../../components/common/PageMeta.jsx';
import ProjectMeta from '../../components/common/ProjectMeta.jsx';
import ResponsiveImage from '../../components/common/ResponsiveImage.jsx';
import Scrub from '../../components/motion/Scrub.jsx';
import { motion } from '../../config/motion.js';
import styles from './ProjectDetailPage.module.css';

/** One template for every project. A block without data is not rendered. */
function CaseStudy({ project, next, total, copy }) {
  const labels = copy.project;
  const { documentation, gallery, outcomes, responsibilities, stack } = project;

  return (
    <article>
      <PageMeta title={project.title} description={project.summary} />

      <header className={`container ${styles.header}`}>
        <h1 className={styles.title} data-enter>
          {project.title}
        </h1>
        <p className={styles.summary} data-enter>
          {project.summary}
        </p>
        <div data-enter>
          <ProjectMeta project={project} labels={labels} />
        </div>
      </header>

      <div className={styles.lead} style={{ background: project.theme.background }} data-enter>
        <Scrub {...motion.scrub.cover}>
          <ResponsiveImage image={project.cover} priority className={styles.cover} />
        </Scrub>
      </div>

      {project.overview && (
        <LabelledSection label={labels.overview}>
          <p className={styles.statement}>{project.overview}</p>
        </LabelledSection>
      )}

      {project.problem && (
        <LabelledSection label={labels.problem}>
          <p className={styles.statement}>{project.problem}</p>
        </LabelledSection>
      )}

      {responsibilities.length > 0 && (
        <LabelledSection label={labels.responsibilities}>
          <ul className={styles.ruled}>
            {responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </LabelledSection>
      )}

      {stack.length > 0 && (
        <LabelledSection label={labels.stack}>
          <ul className={styles.stack}>
            {stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </LabelledSection>
      )}

      {documentation.length > 0 && (
        <LabelledSection label={labels.documentation}>
          <div className={styles.documents}>
            {documentation.map((entry) => (
              <div key={entry.title} className={styles.document}>
                <h3 className={styles.heading}>{entry.title}</h3>
                <p>{entry.body}</p>
                {entry.image && <ResponsiveImage image={entry.image} className={styles.diagram} />}
                {entry.code && (
                  // Focusable so that a long line can be scrolled with the keyboard.
                  <pre
                    className={styles.code}
                    tabIndex={0}
                    role="region"
                    aria-label={labels.example.replace('{title}', entry.title)}
                  >
                    <code>{entry.code}</code>
                  </pre>
                )}
              </div>
            ))}
          </div>
        </LabelledSection>
      )}

      {gallery.length > 0 && <Gallery images={gallery} label={labels.gallery} />}

      {outcomes.length > 0 && (
        <LabelledSection label={labels.outcomes}>
          <dl className={styles.outcomes}>
            {outcomes.map((outcome) => (
              <div key={outcome.label} className={styles.outcome}>
                <dt className="meta">{outcome.label}</dt>
                <dd className={styles.value}>{outcome.value}</dd>
              </div>
            ))}
          </dl>
        </LabelledSection>
      )}

      <NextProject project={next} label={copy.headings.next} all={copy.actions.allWork} total={total} />
    </article>
  );
}

export default function ProjectDetailPage() {
  const data = useLoaderData();

  // Keyed so that going from one project to the next starts every reveal and trigger afresh.
  return <CaseStudy key={data.project.slug} {...data} />;
}
