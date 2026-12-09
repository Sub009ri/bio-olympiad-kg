/** Prefix an absolute site path ("/ru/", "/logo.png") with the deploy base path. */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Site path of a page, always with a trailing slash: ("ru", "") → "/ru/", ("ru", "register") → "/ru/register/". */
export function pagePath(lang: string, path: string): string {
  return `/${lang}/${path ? `${path.replace(/\/$/, '')}/` : ''}`;
}
