/** Writes a complete HTML file for every page, plus 404.html and sitemap.xml. Runs after both Vite builds. */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const server = await import(pathToFileURL(path.resolve('dist-server/entry-server.js')).href);
const template = await readFile(path.join(dist, 'index.html'), 'utf8');
for (const marker of ['<!--head-->', '<!--app-->']) {
  if (!template.includes(marker)) throw new Error(`index.html is missing ${marker}`);
}

const write = async (route, file) => {
  const body = await server.render(route);
  if ((body.match(/<h1[\s>]/g) || []).length !== 1) throw new Error(`${route} must have exactly one h1`);
  const html = template.replace('<!--head-->', () => server.headHtml(route)).replace('<!--app-->', () => body);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
};

for (const page of server.pages) {
  await write(page.path, path.join(dist, page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`));
}
await write('/404', path.join(dist, '404.html'));

const today = new Date().toISOString().slice(0, 10);
await writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${server.pages.map((p) => `  <url><loc>${server.canonical(p.path)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`);
await rm(path.resolve('dist-server'), { recursive: true, force: true });
console.log(`Pre-rendered ${server.pages.length} pages, 404.html and sitemap.xml`);
