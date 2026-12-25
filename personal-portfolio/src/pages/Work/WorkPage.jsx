import { useLoaderData } from 'react-router';
import PageTitle from '../../components/common/PageTitle.jsx';
import ProjectList from '../../components/common/ProjectList.jsx';

export default function WorkPage() {
  const { copy, projects } = useLoaderData();

  return (
    <div className="container section">
      <PageTitle title="Work" />
      <h1 data-enter>{copy.headings.work}</h1>
      <div data-enter>
        <ProjectList projects={projects} headingLevel="h2" />
      </div>
    </div>
  );
}
