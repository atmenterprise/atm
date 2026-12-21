import { blogUrl } from './products';

/*
 * Blog posts are Markdown files in blog_posts/<slug>.md, bundled at build time.
 * Each one is a short highlight that links to the full article on Substack
 * and/or Tech Spaghetti. See "Publishing a blog post" in README.md.
 */

export type BlogSource = { name: 'Substack' | 'Tech Spaghetti'; href: string };
export type BlogBlock =
  | { type: 'heading' | 'paragraph' | 'quote'; text: string }
  | { type: 'list'; ordered: boolean; items: string[] };
export type BlogPost = {
  slug: string;
  url: string;
  title: string;
  date: string;
  excerpt: string;
  cover: string;
  coverAlt: string;
  tags: string[];
  sources: BlogSource[];
  blocks: BlogBlock[];
};

const files = import.meta.glob('/blog_posts/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

const fields = ['title', 'date', 'excerpt', 'cover', 'coverAlt', 'tags', 'substack', 'techSpaghetti'];

const unquote = (value: string) => value.replace(/^(["'])(.*)\1$/, '$2');

export const tagSlug = (tag: string) => tag.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const tagUrl = (tag: string) => `${blogUrl}?tag=${tagSlug(tag)}`;

function parseBody(path: string, body: string) {
  const blocks: BlogBlock[] = [];
  let open = false;
  for (const line of body.replace(/<!--[\s\S]*?-->/g, '').split(/\r?\n/)) {
    const text = line.trim();
    if (!text) { open = false; continue; }
    if (/^(```|!\[)/.test(text)) throw new Error(`${path}: code blocks and inline images aren't supported in blog highlights. Leave them to the full article.`);

    const heading = /^#{2,3}\s+(.+)$/.exec(text);
    if (heading) { blocks.push({ type: 'heading', text: heading[1] }); open = false; continue; }

    const last = blocks.at(-1);
    const item = /^(?:[-*+]|(\d+)\.)\s+(.+)$/.exec(text);
    if (item) {
      const ordered = !!item[1];
      if (last?.type === 'list' && last.ordered === ordered) last.items.push(item[2]);
      else blocks.push({ type: 'list', ordered, items: [item[2]] });
      open = true;
      continue;
    }

    const quote = /^>\s?(.*)$/.exec(text);
    const type = quote ? 'quote' : 'paragraph';
    const content = quote ? quote[1] : text;
    // A wrapped line continues the block above it.
    if (open && last?.type === 'list' && !quote) last.items[last.items.length - 1] += ` ${content}`;
    else if (open && last?.type === type) last.text += ` ${content}`;
    else blocks.push({ type, text: content });
    open = true;
  }
  return blocks;
}

function parsePost(path: string, source: string): BlogPost {
  const slug = path.split('/').at(-1)!.replace(/\.md$/, '');
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`${path}: use lowercase letters, numbers and hyphens in the file name. It becomes the page address.`);
  const match = /^\s*---\r?\n([\s\S]*?)\r?\n---\s*(?:\r?\n|$)([\s\S]*)$/.exec(source);
  if (!match) throw new Error(`${path}: start the file with a front matter block between two "---" lines.`);

  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim()) continue;
    const field = /^(\w+):\s*(.*)$/.exec(line);
    if (!field || !fields.includes(field[1])) throw new Error(`${path}: can't read "${line}". Use one "name: value" line for each of: ${fields.join(', ')}.`);
    meta[field[1]] = unquote(field[2].trim());
  }
  for (const name of ['title', 'date', 'excerpt', 'cover', 'coverAlt', 'tags']) {
    if (!meta[name]) throw new Error(`${path}: "${name}" is missing.`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date) || Number.isNaN(Date.parse(meta.date))) throw new Error(`${path}: "date" must be YYYY-MM-DD.`);

  const tags = meta.tags.replace(/^\[|\]$/g, '').split(',').map(tag => unquote(tag.trim())).filter(Boolean);
  if (!tags.length) throw new Error(`${path}: add at least one tag.`);

  const sources: BlogSource[] = [];
  if (meta.substack) sources.push({ name: 'Substack', href: meta.substack });
  if (meta.techSpaghetti) sources.push({ name: 'Tech Spaghetti', href: meta.techSpaghetti });
  if (!sources.length) throw new Error(`${path}: add a "substack" or "techSpaghetti" link to the full article.`);
  for (const { name, href } of sources) if (!/^https:\/\/\S+$/.test(href)) throw new Error(`${path}: the ${name} link must start with https://.`);

  return {
    slug,
    url: `${blogUrl}${slug}/`,
    title: meta.title,
    date: meta.date,
    excerpt: meta.excerpt,
    cover: `${blogUrl}covers/${meta.cover}`,
    coverAlt: meta.coverAlt,
    tags,
    sources,
    blocks: parseBody(path, match[2]),
  };
}

export const posts: BlogPost[] = Object.entries(files)
  .map(([path, source]) => parsePost(path, source))
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

/** Every tag in use, most used first. Tags that differ only in case or punctuation count as one. */
export const blogTags = [...posts.flatMap(post => post.tags).reduce((tags, name) => {
  const slug = tagSlug(name);
  const tag = tags.get(slug) ?? { slug, name, count: 0 };
  tag.count += 1;
  return tags.set(slug, tag);
}, new Map<string, { slug: string; name: string; count: number }>()).values()]
  .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
