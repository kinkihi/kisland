/** Join site `base` with a path. Accepts `#hash`, absolute http(s), and mailto. */
export function withBase(path: string): string {
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('tel:')
  ) {
    return path;
  }

  if (path.startsWith('#')) {
    return path;
  }

  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const normalized = path.startsWith('/') ? path : `/${path}`;

  if (!base || base === '/') {
    return normalized;
  }

  return `${base}${normalized}`;
}
