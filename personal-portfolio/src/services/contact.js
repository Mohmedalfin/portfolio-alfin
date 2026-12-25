/** Some mail programs cut off a `mailto:` address longer than this. */
export const MAILTO_SAFE_LENGTH = 1800;

export function buildMailto({ to, subject, body }) {
  // Mail programs expect CRLF line breaks, and %20 rather than + for spaces.
  const lines = body.replace(/\r?\n/g, '\r\n');
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines)}`;
}

/**
 * The one place a message leaves the form. There is no server yet, so nothing is sent: the caller
 * gets a `mailto:` address to offer instead. Replace the body with an API call when one exists.
 */
export async function submitContact({ name, email, message }, { to, subject }) {
  const body = `${message.trim()}\n\n${name.trim()} (${email.trim()})`;
  const mailto = buildMailto({ to, subject: subject.replace('{name}', name.trim()), body });
  return { sent: false, mailto };
}
