import styles from './ContactForm.module.css';

/** A labelled field with its error beneath. The space for the error is always there. */
export default function ContactField({ name, label, error, multiline = false, ref, ...props }) {
  const Control = multiline ? 'textarea' : 'input';
  const id = `contact-${name}`;

  return (
    <div className={styles.field}>
      <label className={`meta ${styles.label}`} htmlFor={id}>
        {label}
      </label>
      <Control
        ref={ref}
        id={id}
        name={name}
        className={styles.control}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...(multiline ? { rows: 4, 'data-lenis-prevent': true } : {})}
        {...props}
      />
      <p id={`${id}-error`} className={styles.error}>
        {error}
      </p>
    </div>
  );
}
