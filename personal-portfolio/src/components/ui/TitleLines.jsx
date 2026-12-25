import styles from './TitleLines.module.css';

/** A heading set on the lines the author chose. It still reads as one sentence. */
export default function TitleLines({ lines }) {
  return lines.map((line) => (
    <span key={line} className={styles.line}>
      {line}{' '}
    </span>
  ));
}
