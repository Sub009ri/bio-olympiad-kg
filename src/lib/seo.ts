// Build-time helpers for absolute URLs (canonical, hreflang, sitemap, Open Graph).
// Used only in .astro frontmatter and endpoints — never in browser scripts.
import { withBase } from './url';

/**
 * Origin every absolute URL is built on. CANONICAL_SITE (e.g. https://voobolympiad.fly.dev) lets a
 * mirror point search engines at the main copy; otherwise the site's own address + base path is used.
 */
function origin(): string {
  const canonical = process.env.CANONICAL_SITE?.replace(/\/$/, '');
  if (canonical) return canonical;
  const site = (import.meta.env.SITE ?? '').replace(/\/$/, '');
  return site + withBase('/').replace(/\/$/, '');
}

/** Absolute URL for a base-less site path ("/ru/register/"). */
export function absoluteUrl(path: string): string {
  return origin() + (path.startsWith('/') ? path : `/${path}`);
}
