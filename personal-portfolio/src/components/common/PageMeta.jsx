import { useEffect } from 'react';
import { useRouteLoaderData } from 'react-router';

const setContent = (selector, content) => document.querySelector(selector)?.setAttribute('content', content);

/**
 * Title and description of the page being viewed. React's own <title> and <meta> would sit after
 * the static ones in index.html and be ignored, so those are updated in place.
 * `noindex` is for addresses that do not exist, which the host still serves with status 200.
 */
export default function PageMeta({ title, description, noindex = false }) {
  const { profile, copy } = useRouteLoaderData('root');
  const { name, role } = profile;
  const summary = description ?? copy.meta.home;

  useEffect(() => {
    const heading = title ? `${title} — ${name}` : `${name} — ${role}`;
    document.title = heading;
    setContent('meta[name="description"]', summary);
    setContent('meta[property="og:title"]', heading);
    setContent('meta[property="og:description"]', summary);
  }, [title, summary, name, role]);

  useEffect(() => {
    if (!noindex) return undefined;
    const robots = Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' });
    document.head.append(robots);
    return () => robots.remove();
  }, [noindex]);

  return null;
}
