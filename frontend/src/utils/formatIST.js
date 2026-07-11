export function formatIST(dateLike, opts = {}) {
  let value = dateLike;
  // If the backend ever returns a bare "YYYY-MM-DD HH:mm:ss" string (no TZ),
  // treat it as UTC so the IST conversion is correct.
  if (
    typeof value === 'string' &&
    /^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}$/.test(value)
  ) {
    value = value.replace(' ', 'T') + 'Z';
  }
  const d = new Date(value);
  if (isNaN(d.getTime())) return '';
  return d.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    year: opts.includeYear ? 'numeric' : undefined,
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}
