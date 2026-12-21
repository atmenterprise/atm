import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

const site = 'https://www.appsthatmatter.uk';
const root = '<div id="root"></div>';

const escapeHtml = text => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Gives a blog post its own metadata, starting from the built blog/index.html. */
function postHtml(template, post) {
  const values = [
    [/(<title>)[^<]*(<\/title>)/, `${post.title} | Apps That Matter`],
    [/(<meta name="description" content=")[^"]*(")/, post.excerpt],
    [/(<link rel="canonical" href=")[^"]*(")/, site + post.url],
    [/(<meta property="og:type" content=")[^"]*(")/, 'article'],
    [/(<meta property="og:title" content=")[^"]*(")/, post.title],
    [/(<meta property="og:description" content=")[^"]*(")/, post.excerpt],
    [/(<meta property="og:url" content=")[^"]*(")/, site + post.url],
    [/(<meta property="og:image" content=")[^"]*(")/, site + post.cover],
  ];
  const html = values.reduce((page, [pattern, value]) => {
    if (!pattern.test(page)) throw new Error(`blog/index.html is missing metadata matching ${pattern}`);
    return page.replace(pattern, (_, before, after) => before + escapeHtml(value) + after);
  }, template);
  const extra = [
    `<meta property="og:image:alt" content="${escapeHtml(post.coverAlt)}" />`,
    `<meta property="article:published_time" content="${post.date}" />`,
    ...post.tags.map(tag => `<meta property="article:tag" content="${escapeHtml(tag)}" />`),
    '<meta name="twitter:card" content="summary_large_image" />',
  ];
  return html.replace('</head>', () => `  ${extra.join('\n    ')}\n  </head>`);
}

const server = await createServer({
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null, ws: false },
});
try {
  const { render } = await server.ssrLoadModule('/src/prerender.tsx');
  const { posts } = await server.ssrLoadModule('/src/blog.ts');
  const writePage = async (path, html) => {
    const file = `dist${path}index.html`;
    if (!html.includes(root)) throw new Error(`Missing React root in ${file}`);
    await writeFile(file, html.replace(root, () => `<div id="root">${render(path)}</div>`));
  };

  // Posts have no entry HTML of their own, so read the blog template before it is prerendered.
  const template = await readFile('dist/blog/index.html', 'utf8');
  for (const post of posts) {
    await access(`dist${post.cover}`).catch(() => { throw new Error(`blog_posts/${post.slug}.md: cover image not found at public${post.cover}`); });
    await mkdir(`dist${post.url}`, { recursive: true });
    await writePage(post.url, postHtml(template, post));
  }

  for (const path of ['/', '/openmarkdown/', '/koonj/', '/koonj/download/', '/langbraid/', '/storage-connectors/', '/products/', '/releases/', '/blog/', '/privacy/', '/disclaimer/']) {
    await writePage(path, await readFile(`dist${path}index.html`, 'utf8'));
  }

  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  const urls = posts.map(post => `  <url><loc>${site}${post.url}</loc></url>\n`).join('');
  await writeFile('dist/sitemap.xml', sitemap.replace('</urlset>', () => `${urls}</urlset>`));
} finally {
  await server.close();
}
