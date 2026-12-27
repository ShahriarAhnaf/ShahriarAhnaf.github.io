import { mkdir, readdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';

// GitHub Pages serves /blog/post/ from blog/post/index.html.
// Vinext's trailingSlash export currently redirects dynamic routes during prerender.
const root = 'dist/client';
const site = 'https://shahriarahnaf.github.io/';
const urls = [];
async function directoryUrls(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const source = path.join(directory, entry.name);
    if (entry.isDirectory()) await directoryUrls(source);
    else if (entry.name.endsWith('.html') && entry.name !== '404.html') {
      let output = source;
      if (entry.name !== 'index.html') {
        const destination = source.slice(0, -5);
        await mkdir(destination, { recursive: true });
        output = path.join(destination, 'index.html');
        await rename(source, output);
      }
      const html = await readFile(output, 'utf8');
      const canonical = html.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1];
      const url = site + path.relative(root, output).split(path.sep).join('/').replace(/index\.html$/, '');
      if (canonical && new URL(canonical).href === url) urls.push(url);
    }
  }
}
await directoryUrls(root);
await writeFile(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.sort().map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`);
