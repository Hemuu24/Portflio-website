import { mkdir, copyFile, cp, readFile, writeFile } from 'node:fs/promises';

const vercelOrigin = 'https://hemanthnarayana.vercel.app';
const customOrigin = 'https://hemanthnarayana.me';
const origin = process.env.SITE_ORIGIN || vercelOrigin;
if (origin !== vercelOrigin && origin !== customOrigin) {
  throw new Error('SITE_ORIGIN must be the Vercel or apex HTTPS URL without a trailing slash.');
}

await mkdir('dist', { recursive: true });
const html = await readFile('index.html', 'utf8');
await writeFile('dist/index.html', html.replaceAll(vercelOrigin, origin));
for (const file of ['style.css', 'script.js', 'favicon.svg']) {
  await copyFile(file, `dist/${file}`);
}
await cp('assets', 'dist/assets', { recursive: true });
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${origin}/</loc></url>
</urlset>
`);
console.log(`Built portfolio to dist/ with canonical URL ${origin}/`);
