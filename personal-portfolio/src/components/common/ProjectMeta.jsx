import styles from './ProjectMeta.module.css';

/** The facts of a project, in ruled columns. Links that do not exist are left out. */
export default function ProjectMeta({ project, labels }) {
  const links = [
    [labels.live, project.links.live],
    [labels.repo, project.links.repo],
  ].filter(([, url]) => url);
  const facts = [
    [labels.category, project.category],
    [labels.role, project.role],
    [labels.year, project.year],
  ];

  return (
    <dl className={styles.list}>
      {facts.map(([term, value]) => (
        <div key={term} className={styles.fact}>
          <dt className={`meta ${styles.term}`}>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
      {links.length > 0 && (
        <div className={styles.fact}>
          <dt className={`meta ${styles.term}`}>{labels.links}</dt>
          <dd className={styles.links}>
            {links.map(([text, url]) => (
              <a key={text} className={styles.link} href={url} target="_blank" rel="noreferrer">
                {text} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </dd>
        </div>
      )}
    </dl>
  );
}
