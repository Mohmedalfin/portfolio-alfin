import { useLoaderData } from 'react-router';
import PageTitle from '../../components/common/PageTitle.jsx';
import AboutPreview from '../../sections/AboutPreview/AboutPreview.jsx';
import FeaturedWork from '../../sections/FeaturedWork/FeaturedWork.jsx';
import Hero from '../../sections/Hero/Hero.jsx';
import Intro from '../../sections/Intro/Intro.jsx';

export default function HomePage() {
  const { profile, copy, projects, total, about } = useLoaderData();

  return (
    <>
      <PageTitle />
      <Hero profile={profile} />
      <Intro headline={profile.headline} text={profile.intro} action={copy.actions.aboutMe} />
      <FeaturedWork
        projects={projects}
        total={total}
        label={copy.headings.featured}
        action={copy.actions.allWork}
      />
      <AboutPreview
        lead={about.story.at(-1)}
        services={about.services}
        skills={about.skills}
        label={copy.headings.howIWork}
        action={copy.actions.moreAbout}
      />
    </>
  );
}
