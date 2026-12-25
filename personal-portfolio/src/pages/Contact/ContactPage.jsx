import { useLoaderData } from 'react-router';
import PageTitle from '../../components/common/PageTitle.jsx';

export default function ContactPage() {
  const { profile, socials, copy } = useLoaderData();

  return (
    <div className="container section">
      <PageTitle title="Contact" />
      <h1 data-enter>{copy.headings.contact}</h1>
      <p data-enter>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
      <ul data-enter>
        {socials.map((social) => (
          <li key={social.label}>
            <a href={social.url} target="_blank" rel="noreferrer">
              {social.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
