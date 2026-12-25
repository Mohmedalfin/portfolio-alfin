import { useEffect, useState } from 'react';
import styles from './CopyButton.module.css';

/** Copies `text` and says whether it worked. The text itself should stay readable nearby. */
export default function CopyButton({ text, label, copied, failed }) {
  const [state, setState] = useState('idle');

  useEffect(() => {
    if (state === 'idle') return undefined;
    const timer = window.setTimeout(() => setState('idle'), 4000);
    return () => window.clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      // Missing on insecure origins, and refused when permission is denied.
      await navigator.clipboard.writeText(text);
      setState('copied');
    } catch {
      setState('failed');
    }
  };

  return (
    <span className={styles.copy}>
      <button type="button" className={styles.button} onClick={copy}>
        {state === 'copied' ? copied : label}
      </button>
      <span role="status" className={state === 'failed' ? styles.failed : 'visually-hidden'}>
        {state === 'copied' && copied}
        {state === 'failed' && failed}
      </span>
    </span>
  );
}
