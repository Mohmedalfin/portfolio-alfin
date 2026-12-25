import { useEffect, useState } from 'react';

/** The current time somewhere else, updated as each minute turns. */
export default function LocalTime({ timeZone, className }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let timer;
    const schedule = () => {
      timer = window.setTimeout(() => {
        setNow(new Date());
        schedule();
      }, 60000 - (Date.now() % 60000));
    };
    schedule();
    return () => window.clearTimeout(timer);
  }, []);

  const text = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone,
    timeZoneName: 'short',
  }).format(now);

  return (
    <time className={className} dateTime={now.toISOString()}>
      {text}
    </time>
  );
}
