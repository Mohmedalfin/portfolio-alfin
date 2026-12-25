import { useLoaderData } from 'react-router';
import PageTitle from '../../components/common/PageTitle.jsx';

export default function AboutPage() {
  const { copy, about } = useLoaderData();

  return (
    <div className="container section">
      <PageTitle title="About" />
      <h1 data-enter>{copy.headings.about}</h1>
      {about.story.map((paragraph) => (
        <p key={paragraph} data-enter>{paragraph}</p>
      ))}
      <h2>{copy.headings.experience}</h2>
      <ul>
        {about.experience.map((item) => (
          <li key={item.organization}>
            {item.role}, {item.organization}
          </li>
        ))}
      </ul>
      <h2>{copy.headings.education}</h2>
      <ul>
        {about.education.map((item) => (
          <li key={item.institution}>
            {item.program}, {item.institution}
          </li>
        ))}
      </ul>
    </div>
  );
}
