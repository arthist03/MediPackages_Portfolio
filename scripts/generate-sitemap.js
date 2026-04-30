const fs = require('fs');
const path = require('path');

const SITE_URL = process.env.SITE_URL || process.env.VITE_SITE_URL || 'https://medipackages.example';

const routes = [
  '/',
  '/features',
  '/about',
  '/contact',
  '/get-started',
  '/get-started/android',
  '/get-started/ios',
];

function buildSitemap() {
  const urls = routes.map((r) => {
    return `  <url>\n    <loc>${SITE_URL.replace(/\/$/, '') + r}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.7</priority>\n  </url>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;

  const distDir = path.join(__dirname, '..', 'dist');
  if (!fs.existsSync(distDir)) fs.mkdirSync(distDir, { recursive: true });
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml);
  console.log('sitemap.xml generated');

  const robots = `User-agent: *\nAllow: /\nSitemap: ${SITE_URL.replace(/\/$/, '')}/sitemap.xml`;
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robots);
  console.log('robots.txt generated');
}

buildSitemap();
