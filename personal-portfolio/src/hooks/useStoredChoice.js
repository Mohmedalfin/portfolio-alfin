import { useCallback, useState } from 'react';

function read(key, choices) {
  try {
    const value = localStorage.getItem(key);
    return choices.includes(value) ? value : choices[0];
  } catch {
    return choices[0];
  }
}

/** A preference picked from `choices` and remembered between visits. The first one is the default. */
export function useStoredChoice(key, choices) {
  const [choice, setChoice] = useState(() => read(key, choices));

  const choose = useCallback(
    (value) => {
      setChoice(value);
      try {
        localStorage.setItem(key, value);
      } catch {
        // Storage can be blocked; the choice then lasts for this visit only.
      }
    },
    [key],
  );

  return [choice, choose];
}
