const month = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });

/** 'YYYY-MM' as it is shown, for example 'Feb 2025'. */
export function formatMonth(value) {
  return month.format(new Date(`${value}-01T00:00:00Z`));
}
