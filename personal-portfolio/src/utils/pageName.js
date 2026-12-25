/** Label shown on the curtain for a destination path. */
export function pageName(pathname, navigation, homeLabel) {
  if (pathname === '/') return homeLabel;
  const item = navigation.find((entry) => entry.path === pathname);
  if (item) return item.label;
  const slug = pathname.split('/').filter(Boolean).at(-1);
  return slug.charAt(0).toUpperCase() + slug.slice(1).replaceAll('-', ' ');
}
