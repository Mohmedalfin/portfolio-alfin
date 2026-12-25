import { useLoaderData } from 'react-router';
import PageTitle from '../../components/common/PageTitle.jsx';
import ProjectLinks from '../../components/common/ProjectLinks.jsx';

export default function WorkPage() {
  const { copy, projects } = useLoaderData();

  return (
    <div className="container section">
      <PageTitle title="Work" />
      <h1 data-enter>{copy.headings.work}</h1>
      <ProjectLinks projects={projects} />
    </div>
  );
}
