import { defineConfig } from 'astro/config';

// SITE / BASE_PATH задаются при сборке (GitHub Actions). Для своего домена: BASE_PATH=/
export default defineConfig({
  output: 'static',
  // Host names are case-insensitive, but canonical URLs must match exactly — GitHub passes the owner as "Sub009ri".
  site: (process.env.SITE_URL || 'https://sub009ri.github.io').toLowerCase(),
  base: process.env.BASE_PATH || '/',
});
