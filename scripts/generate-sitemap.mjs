// Postbuild script: scans the prerendered output and writes sitemap.xml.
// Runs after `ng build`. The list of indexable URLs is derived from the
// folders Angular created — one folder per prerendered route.

import {
  copyFileSync,
  existsSync,
  readdirSync,
  statSync,
  writeFileSync,
} from 'fs';
import { join } from 'path';

const SITE_URL = process.env['BESI_SITE_URL'] ?? 'https://besi.hu';
const DIST = 'dist/besi/browser';

const SKIP_PREFIXES = [
  '/dev',
  '/uzenetek',
  '/profil',
  '/bejelentkezes',
  '/regisztracio',
  '/kereses',
];

function findRoutes(dir, prefix = '') {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (!statSync(full).isDirectory()) continue;
    const path = `${prefix}/${entry}`;
    if (existsSync(join(full, 'index.html'))) {
      out.push(path);
    }
    out.push(...findRoutes(full, path));
  }
  return out;
}

function priorityFor(path) {
  if (path === '/') return '1.0';
  if (path.startsWith('/tanar/')) return '0.8';
  if (path.endsWith('-tanar') || path.endsWith('-felkeszito')) return '0.9';
  return '0.6';
}

function changeFreqFor(path) {
  if (path === '/') return 'daily';
  if (path.startsWith('/tanar/')) return 'weekly';
  return 'monthly';
}

const today = new Date().toISOString().slice(0, 10);
const routes = ['/', ...findRoutes(DIST)];

const filtered = [...new Set(routes)]
  .filter((p) => !SKIP_PREFIXES.some((s) => p === s || p.startsWith(`${s}/`)))
  .sort();

const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  filtered
    .map(
      (p) =>
        `  <url>\n` +
        `    <loc>${SITE_URL}${p === '/' ? '/' : p}</loc>\n` +
        `    <lastmod>${today}</lastmod>\n` +
        `    <changefreq>${changeFreqFor(p)}</changefreq>\n` +
        `    <priority>${priorityFor(p)}</priority>\n` +
        `  </url>`,
    )
    .join('\n') +
  `\n</urlset>\n`;

writeFileSync(join(DIST, 'sitemap.xml'), xml);
console.log(`✓ Wrote sitemap.xml with ${filtered.length} URLs to ${DIST}`);

// SPA fallback for hosts without a redirect rule (e.g. GitHub Pages):
// when the host returns 404.html for an unmatched URL, the same Angular
// app boots there and routes client-side to the requested path.
copyFileSync(join(DIST, 'index.html'), join(DIST, '404.html'));
console.log('✓ Wrote 404.html (SPA fallback for client-only routes)');
