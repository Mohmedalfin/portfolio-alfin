import { useLoaderData } from 'react-router';
import PageMeta from '../../components/common/PageMeta.jsx';
import ContactDetails from '../../sections/ContactDetails/ContactDetails.jsx';
import ContactForm from '../../sections/ContactForm/ContactForm.jsx';
import TitleLines from '../../components/ui/TitleLines.jsx';
import styles from './ContactPage.module.css';

export default function ContactPage() {
  const { profile, socials, copy } = useLoaderData();
  const labels = copy.contact;
  const clipboard = { copied: labels.copied, failed: labels.copyFailed };

  return (
    <div className={styles.page}>
      <PageMeta title={copy.headings.contact} description={copy.meta.contact} />

      <div className={`container grid ${styles.layout}`}>
        <header className={styles.header}>
          <h1 className={styles.title} data-enter>
            <TitleLines lines={labels.title} />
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
