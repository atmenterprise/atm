import { products, type Product } from './products';

/*
 * Release notes are written in Markdown under release_notes/<product>/*.md and
 * bundled at build time, so adding a release is: edit the file, push to main.
 * See the comment at the top of each releases.md for the format.
 */

export type ReleaseLink = { label: string; href: string };
export type ReleaseItem = { text: string; children: string[] };
export type ReleaseGroup = { heading?: string; items: ReleaseItem[] };
export type Release = {
  id: string;
  product: Product;
  version: string;
  title: string;
  date: string;
  summary?: string;
  downloads: ReleaseLink[];
  groups: ReleaseGroup[];
  latest: boolean;
};

const productFolders: Record<string, Product['id']> = { koonj: 'koonj', openmarkdown: 'markdown', langbraid: 'langbraid', 'storage-connectors': 'storage-connectors' };

const files = import.meta.glob('/release_notes/*/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

const linkPattern = /^\[([^\]]+)\]\(([^)\s]+)\)$/;

function parseFile(path: string, source: string) {
  const folder = path.split('/').at(-2)!;
  const productId = productFolders[folder];
  if (!productId) throw new Error(`${path}: unknown product folder "${folder}". Use one of: ${Object.keys(productFolders).join(', ')}.`);
  const product = products.find(item => item.id === productId)!;

  const releases: Omit<Release, 'latest'>[] = [];
  let release: Omit<Release, 'latest'> | undefined;
  let group: ReleaseGroup | undefined;
  let item: ReleaseItem | undefined;
  let child = false;

  const lines = source.replace(/<!--[\s\S]*?-->/g, '').split(/\r?\n/);
  lines.forEach((line, index) => {
    const where = `${path}:${index + 1}`;
    const trimmed = line.trim();
    if (!trimmed || /^#\s/.test(trimmed)) { item = trimmed ? undefined : item; return; }

    const heading = /^##\s+(.+)$/.exec(trimmed);
    if (heading) {
      const [version, ...title] = heading[1].split(/\s+[—–-]\s+/);
      release = { id: `${folder}-${version}`.toLowerCase().replace(/[^a-z0-9.-]+/g, '-'), product, version: version.replace(/^v/i, ''), title: title.join(' — '), date: '', downloads: [], groups: [] };
      releases.push(release);
      group = item = undefined;
      return;
    }
    if (!release) throw new Error(`${where}: content must follow a "## <version> — <title>" heading.`);

    const meta = /^(date|download|summary):\s*(.+)$/i.exec(trimmed);
    if (meta && !group) {
      const [, key, value] = meta;
      if (key.toLowerCase() === 'date') release.date = value;
      else if (key.toLowerCase() === 'summary') release.summary = value;
      else {
        const link = linkPattern.exec(value);
        release.downloads.push(link ? { label: link[1], href: link[2] } : { label: 'Download', href: value });
      }
      return;
    }

    const subheading = /^###\s+(.+)$/.exec(trimmed);
    if (subheading) {
      group = { heading: subheading[1], items: [] };
      release.groups.push(group);
      item = undefined;
      return;
    }

    const bullet = /^(\s*)[-*+]\s+(.+)$/.exec(line);
    if (bullet) {
      if (!group) { group = { items: [] }; release.groups.push(group); }
      child = bullet[1].replace(/\t/g, '  ').length >= 2 && !!group.items.length;
      if (child) group.items.at(-1)!.children.push(bullet[2]);
      else { item = { text: bullet[2], children: [] }; group.items.push(item); }
      return;
    }

    // A wrapped line continues the previous bullet, or the summary before any bullets.
    if (item) {
      if (child) item.children[item.children.length - 1] += ` ${trimmed}`;
      else item.text += ` ${trimmed}`;
    } else release.summary = release.summary ? `${release.summary} ${trimmed}` : trimmed;
  });

  for (const entry of releases) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.date) || Number.isNaN(Date.parse(entry.date))) {
      throw new Error(`${path}: release ${entry.version} needs a "Date: YYYY-MM-DD" line.`);
    }
    if (!entry.title) entry.title = `${product.name} ${entry.version}`;
  }
  return releases;
}

const byDate = (a: Omit<Release, 'latest'>, b: Omit<Release, 'latest'>) => b.date.localeCompare(a.date) || b.version.localeCompare(a.version, undefined, { numeric: true });

const parsed = Object.entries(files).flatMap(([path, source]) => parseFile(path, source)).sort(byDate);

export const releases: Release[] = parsed.map(release => ({
  ...release,
  latest: parsed.find(other => other.product.id === release.product.id) === release,
}));

export const latestRelease = releases[0];

export function formatReleaseDate(date: string) {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));
}
