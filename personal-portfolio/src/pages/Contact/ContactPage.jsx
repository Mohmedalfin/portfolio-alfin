import { useLoaderData } from 'react-router';
import PageTitle from '../../components/common/PageTitle.jsx';
import ContactDetails from '../../sections/ContactDetails/ContactDetails.jsx';
import ContactForm from '../../sections/ContactForm/ContactForm.jsx';
import styles from './ContactPage.module.css';

export default function ContactPage() {
  const { profile, socials, copy } = useLoaderData();
  const labels = copy.contact;
  const clipboard = { copied: labels.copied, failed: labels.copyFailed };

  return (
    <div className={styles.page}>
      <PageTitle title={copy.headings.contact} />

      <div className={`container grid ${styles.layout}`}>
        <header className={styles.header}>
          <h1 className={styles.title} data-enter>
            {labels.title.map((line) => (
              <span key={line} className={styles.line}>
                {line}{' '}
              </span>
            ))}
          </h1>
          <p className={styles.intro} data-enter>
            {labels.intro}
          </p>
        </header>

        {/* Before the form, so that on a phone the quickest way to get in touch comes first. */}
        <div className={styles.aside} data-enter>
          <ContactDetails
            profile={profile}
            socials={socials}
            copy={labels}
            clipboard={clipboard}
          />
        </div>

        <div className={styles.main} data-enter>
          <ContactForm to={profile.email} copy={labels} clipboard={clipboard} />
        </div>
      </div>
    </div>
  );
}
