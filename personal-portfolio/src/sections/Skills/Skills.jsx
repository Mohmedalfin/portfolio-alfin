import LabelledSection from '../../components/common/LabelledSection.jsx';
import TransitionLink from '../../components/motion/TransitionLink.jsx';
import { paths } from '../../config/routes.js';
import styles from './Skills.module.css';

/** Skills by group, each with the projects it was used in. Unknown slugs are left out. */
export default function Skills({ label, usedIn, groups, projects }) {
  const titles = new Map(projects.map((project) => [project.slug, project.title]));

  return (
    <LabelledSection label={label}>
      {groups.map((group) => (
        <div key={group.group} className={styles.group}>
          <h3 className={`meta ${styles.name}`}>{group.group}</h3>
          <ul>
            {group.items.map((item) => {
              const used = item.projectSlugs.filter((slug) => titles.has(slug));
              return (
                <li key={item.name} className={styles.skill}>
                  <span className={styles.label}>{item.name}</span>
                  {used.length > 0 && (
                    <span className={styles.used}>
                      <span className="meta">{usedIn}</span>
                      {used.map((slug) => (
                        <TransitionLink key={slug} to={paths.project(slug)} className={styles.link}>
                          {titles.get(slug)}
                        </TransitionLink>
                      ))}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </LabelledSection>
  );
}
