import { useLoaderData } from 'react-router';
import LabelledSection from '../../components/common/LabelledSection.jsx';
import PageTitle from '../../components/common/PageTitle.jsx';
import Timeline from '../../components/common/Timeline.jsx';
import FadeIn from '../../components/motion/FadeIn.jsx';
import WordReveal from '../../components/motion/WordReveal.jsx';
import AboutIntro from '../../sections/AboutIntro/AboutIntro.jsx';
import Services from '../../sections/Services/Services.jsx';
import Skills from '../../sections/Skills/Skills.jsx';
import styles from './AboutPage.module.css';

export default function AboutPage() {
  const { profile, copy, about, projects } = useLoaderData();
  const labels = copy.about;
  const [lead, ...story] = about.story;

  const experience = about.experience.map(({ organization, role, ...item }) => ({
    ...item,
    title: organization,
    detail: role,
  }));
  const education = about.education.map(({ institution, program, ...item }) => ({
    ...item,
    title: institution,
    detail: program,
  }));

  return (
    <>
      <PageTitle title={copy.headings.about} />

      <header className={`container ${styles.header}`}>
        <h1 className={styles.title} data-enter>
          {labels.title.map((line) => (
            <span key={line} className={styles.line}>
              {line}{' '}
            </span>
          ))}
        </h1>
      </header>

      <AboutIntro
        text={about.summary}
        facts={[
          [labels.location, profile.location],
          [labels.availability, profile.availability],
        ]}
        photo={about.photos[0]}
      />

      <LabelledSection label={labels.profile} reveal={false}>
        <WordReveal text={lead} className={styles.lead} />
        <FadeIn className={styles.story}>
          {story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </FadeIn>
      </LabelledSection>

      <Services title={labels.services} services={about.services} />

      <LabelledSection label={labels.experience}>
        <Timeline entries={experience} present={labels.present} />
      </LabelledSection>

      <LabelledSection label={labels.education}>
        <Timeline entries={education} present={labels.present} />
      </LabelledSection>

      <Skills label={labels.skills} usedIn={labels.usedIn} groups={about.skills} projects={projects} />
    </>
  );
}
