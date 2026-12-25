// The same key is read by the inline script in index.html.
const KEY = 'intro-seen';

export function hasSeenIntro() {
  try {
    return sessionStorage.getItem(KEY) !== null;
  } catch {
    return false;
  }
}

export function markIntroSeen() {
  try {
    sessionStorage.setItem(KEY, '1');
  } catch {
    // Storage can be blocked; the intro then plays again, which is harmless.
  }
}
