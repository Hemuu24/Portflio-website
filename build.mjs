import { copyFile, cp, mkdir, readFile, writeFile } from 'node:fs/promises';

const liveOrigin = 'https://hemanthnarayana.vercel.app';
const customOrigin = 'https://hemanthnarayana.me';
const origin = process.env.SITE_ORIGIN || liveOrigin;
if (![liveOrigin, customOrigin].includes(origin)) {
  throw new Error('SITE_ORIGIN must be the HTTPS Vercel or apex portfolio origin, without a trailing slash.');
}

await mkdir('dist', { recursive: true });
const page = await readFile('index.html', 'utf8');
await writeFile('dist/index.html', page.replaceAll(liveOrigin, origin));
for (const file of ['style.css', 'script.js', 'main.jpg']) {
  await copyFile(file, 'dist/' + file);
}
for (const directory of ['images', 'fonts']) {
  await cp(directory, 'dist/' + directory, { recursive: true });
}
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n');
await writeFile('dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
  origin + '/</loc></url></urlset>\n');
console.log('Built dist/ with canonical origin ' + origin);
