import { useLoaderData } from 'react-router';
import PageTitle from '../../components/common/PageTitle.jsx';
import ProjectLinks from '../../components/common/ProjectLinks.jsx';
import ResponsiveImage from '../../components/common/ResponsiveImage.jsx';
import styles from './HomePage.module.css';

export default function HomePage() {
  const { profile, copy, projects } = useLoaderData();

  return (
    <>
      <PageTitle />
      <div className={styles.intro}>
        <div className="container" data-enter>
          <h1>{profile.name}</h1>
          <p>{profile.role}</p>
        </div>
        <div data-enter>
          <ResponsiveImage image={profile.portrait} priority className={styles.portrait} />
        </div>
      </div>
      <section className="container section">
        <h2>{copy.headings.featured}</h2>
        <ProjectLinks projects={projects} />
      </section>
    </>
  );
}
