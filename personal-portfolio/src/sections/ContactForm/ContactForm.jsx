import { useEffect, useRef, useState } from 'react';
import CopyButton from '../../components/common/CopyButton.jsx';
import RoundButton from '../../components/ui/RoundButton.jsx';
import { MAILTO_SAFE_LENGTH, submitContact } from '../../services/contact.js';
import { validateContact, validateField } from '../../utils/validateContact.js';
import ContactField from './ContactField.jsx';
import styles from './ContactForm.module.css';

const EMPTY = { name: '', email: '', message: '' };
const INPUT = {
  name: { autoComplete: 'name' },
  email: { type: 'email', autoComplete: 'email' },
  message: { multiline: true },
};

/** Checks the message and offers to hand it to a mail program. It never claims to have sent it. */
export default function ContactForm({ to, copy, clipboard }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [summary, setSummary] = useState('');
  const [result, setResult] = useState(null);
  const fields = useRef({});
  const resultRef = useRef(null);

  useEffect(() => {
    if (result) resultRef.current.scrollIntoView({ block: 'nearest' });
  }, [result]);

  const change = ({ target: { name, value } }) => {
    setValues((current) => ({ ...current, [name]: value }));
    // An error already showing goes as soon as it is fixed; new ones wait for blur.
    if (errors[name]) setErrors((current) => ({ ...current, [name]: validateField(name, value) }));
    setSummary('');
    setResult(null);
  };

  const blur = ({ target: { name, value } }) => {
    setErrors((current) => ({ ...current, [name]: validateField(name, value) }));
  };

  const submit = async (event) => {
    event.preventDefault();
    const found = validateContact(values);
    const invalid = Object.keys(found);
    setErrors(found);

    if (invalid.length > 0) {
      const template = invalid.length === 1 ? copy.summary.one : copy.summary.other;
      setSummary(template.replace('{count}', invalid.length));
      setResult(null);
      fields.current[invalid[0]].focus();
      return;
    }

    setSummary('');
    setResult(await submitContact(values, { to, subject: copy.subject }));
  };

  return (
    <form className={styles.form} onSubmit={submit} noValidate aria-label={copy.formLabel}>
      <p className="meta">{copy.required}</p>

      {Object.entries(INPUT).map(([name, input]) => (
        <ContactField
          key={name}
          ref={(node) => {
            fields.current[name] = node;
          }}
          name={name}
          label={copy.fields[name].label}
          placeholder={copy.fields[name].placeholder}
          error={errors[name] ? copy.errors[name][errors[name]] : null}
          value={values[name]}
          onChange={change}
          onBlur={blur}
          {...input}
        />
      ))}

      <p role="status" className="visually-hidden">
        {summary}
      </p>

      <div className={styles.divider}>
        <div className={styles.action}>
          <RoundButton type="submit">{copy.submit}</RoundButton>
        </div>
      </div>

      <div ref={resultRef} role="status" className={styles.result}>
        {result && !result.sent && (
          <>
            <p className={styles.notice}>{copy.notSent}</p>
            <div className={styles.actions}>
              <a className={styles.mail} href={result.mailto}>
                {copy.openMail}
              </a>
              <CopyButton text={values.message} label={copy.copyMessage} {...clipboard} />
            </div>
            {result.mailto.length > MAILTO_SAFE_LENGTH && <p className="meta">{copy.longMessage}</p>}
          </>
        )}
      </div>
    </form>
  );
}
