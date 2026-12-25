import FadeIn from '../../components/motion/FadeIn.jsx';
import styles from './Services.module.css';

export default function Services({ title, services }) {
  return (
    <section className={`container ${styles.services}`}>
      <h2 className={styles.title}>{title}</h2>
      <FadeIn>
        <ol className={styles.list}>
          {services.map((service, index) => (
            <li key={service.title} className={styles.item}>
              <span className={`meta ${styles.number}`} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className={styles.name}>{service.title}</h3>
              <p className={styles.description}>{service.description}</p>
            </li>
          ))}
        </ol>
      </FadeIn>
    </section>
  );
}
