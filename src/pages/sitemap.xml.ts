import { langs } from '../i18n';
import { pagePath } from '../lib/url';
import { absoluteUrl } from '../lib/seo';

const PAGES = ['', 'register'];
const HREFLANG = { ru: 'ru', kg: 'ky', en: 'en' } as const;

export function GET() {
  const urls = PAGES.flatMap((path) =>
    langs.map((lang) => {
      const alternates = langs
        .map((l) => `    <xhtml:link rel="alternate" hreflang="${HREFLANG[l]}" href="${absoluteUrl(pagePath(l, path))}"/>`)
        .join('\n');
      return `  <url>\n    <loc>${absoluteUrl(pagePath(lang, path))}</loc>\n${alternates}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(pagePath('ru', path))}"/>\n  </url>`;
    }),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
