import styles from './SectionLabel.module.css';

/** The small heading that names a section. */
export default function SectionLabel({ as: Component = 'h2', className = '', children }) {
  return <Component className={`meta ${styles.label} ${className}`}>{children}</Component>;
}
