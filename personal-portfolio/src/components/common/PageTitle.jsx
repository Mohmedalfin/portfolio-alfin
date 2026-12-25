import { useEffect } from 'react';
import { useRouteLoaderData } from 'react-router';

// React's <title> would sit after the static one in index.html and be ignored, so set it directly.
export default function PageTitle({ title }) {
  const { name, role } = useRouteLoaderData('root').profile;

  useEffect(() => {
    document.title = title ? `${title} — ${name}` : `${name} — ${role}`;
  }, [title, name, role]);

  return null;
}
