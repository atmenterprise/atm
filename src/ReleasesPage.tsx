import { Fragment, useEffect, useState, type ReactNode } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import ProductIcon from './components/ProductIcon';
import { Badge } from './components/ui/badge';
import { Button } from './components/ui/button';
import { products, releasesUrl } from './products';
import { formatReleaseDate, releases, type Release } from './releases';

const productParam: Record<string, string> = { koonj: 'koonj', markdown: 'openmarkdown', langbraid: 'langbraid', 'storage-connectors': 'storage-connectors' };

/** Renders the inline Markdown the release notes allow: `code`, **bold** and [links](url). */
export function InlineMarkdown({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const pattern = /`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    parts.push(text.slice(last, match.index));
    const key = match.index;
    if (match[1]) parts.push(<code key={key} className="break-words rounded-md bg-surface px-1.5 py-0.5 font-mono text-[.88em] text-ink">{match[1]}</code>);
    else if (match[2]) parts.push(<strong key={key} className="font-semibold text-ink">{match[2]}</strong>);
    else parts.push(<a key={key} className="text-action underline-offset-2 hover:underline" href={match[4]}>{match[3]}</a>);
    last = match.index + match[0].length;
  }
  parts.push(text.slice(last));
  return <>{parts.map((part, index) => <Fragment key={index}>{part}</Fragment>)}</>;
}

function ReleaseCard({ release }: { release: Release }) {
  const [primary, ...others] = release.downloads;
  return <article id={release.id} className="scroll-mt-24 rounded-[28px] bg-white p-7 shadow-[inset_0_0_0_1px_var(--color-hairline)] md:p-10">
    <header>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <a href={release.product.url} className="inline-flex items-center gap-2 text-sm font-medium text-ink">
          <ProductIcon product={release.product} className="size-7 rounded-lg" />{release.product.name}
        </a>
        <Badge tone="neutral" className="font-mono">v{release.version}</Badge>
        {release.latest && <Badge tone="positive"><span className="size-1.5 rounded-full bg-[#30d158]" aria-hidden="true" />Latest</Badge>}
        <time dateTime={release.date} className="text-sm text-faint sm:ml-auto">{formatReleaseDate(release.date)}</time>
      </div>
      <h2 className="m-0 mt-5 font-display text-[28px] font-semibold leading-tight tracking-[-.025em] md:text-[34px]">
        <a href={`#${release.id}`} className="hover:underline underline-offset-4 decoration-line">{release.title}</a>
      </h2>
      {release.summary && <p className="m-0 mt-3 max-w-2xl text-[17px] leading-relaxed text-muted"><InlineMarkdown text={release.summary} /></p>}
    </header>

    {release.groups.length > 0 && <div className="mt-7 grid gap-6 border-t border-hairline pt-7">
      {release.groups.map((group, index) => <section key={group.heading ?? index}>
        {group.heading && <h3 className="m-0 mb-3 text-xs font-semibold tracking-[.12em] text-faint uppercase">{group.heading}</h3>}
        <ul className="m-0 grid list-none gap-2.5 p-0">
          {group.items.map((item, i) => <li key={i} className="relative pl-5 text-[15px] leading-relaxed text-ink/85 before:absolute before:left-0 before:top-[.7em] before:size-1.5 before:rounded-full before:bg-line before:content-['']">
            <InlineMarkdown text={item.text} />
            {item.children.length > 0 && <ul className="m-0 mt-2 grid list-none gap-1.5 p-0">
              {item.children.map((sub, j) => <li key={j} className="relative pl-4 text-muted before:absolute before:left-0 before:top-[.75em] before:h-px before:w-2 before:bg-line before:content-['']"><InlineMarkdown text={sub} /></li>)}
            </ul>}
          </li>)}
        </ul>
      </section>)}
    </div>}

    {primary && <footer className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
      <Button asChild size="lg"><a href={primary.href}>{primary.label} <Download aria-hidden="true" /></a></Button>
      {others.map(link => <a key={link.href} className="inline-flex items-center gap-1 text-[15px] text-action underline-offset-4 hover:underline" href={link.href}>
        {link.label} <ArrowUpRight size={15} aria-hidden="true" />
      </a>)}
    </footer>}
  </article>;
}

export default function ReleasesPage() {
  const [filter, setFilter] = useState('all');
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('product');
    const match = Object.entries(productParam).find(([, param]) => param === requested);
    if (match) setFilter(match[0]);
  }, []);
  const choose = (id: string) => {
    setFilter(id);
    const url = id === 'all' ? releasesUrl : `${releasesUrl}?product=${productParam[id]}`;
    window.history.replaceState(null, '', url);
  };
  const visible = releases.filter(release => filter === 'all' || release.product.id === filter);
  const latestByProduct = products.map(product => releases.find(release => release.product.id === product.id)).filter(release => !!release);

  return <div className="mx-auto w-full max-w-[880px] px-5 py-20 md:px-6 md:py-28">
    <div className="text-center">
      <p className="m-0 text-xs font-semibold tracking-[.12em] text-faint">WHAT’S NEW</p>
      <h1 className="m-0 mt-4 font-display text-[48px] font-semibold tracking-[-.035em] md:text-[72px]">Release notes</h1>
      <p className="mx-auto m-0 mt-3 max-w-xl text-xl text-muted md:text-2xl">Every release of our products, what changed, and where to get it.</p>
    </div>

    <div className="mt-12 grid gap-3 sm:grid-cols-2">
      {latestByProduct.map(release => <a key={release.id} href={`#${release.id}`} className="group flex items-center gap-4 rounded-[22px] bg-surface p-5 transition-shadow hover:shadow-tile">
        <ProductIcon product={release.product} className="size-12 rounded-xl" />
        <span className="min-w-0">
          <span className="block text-xs font-medium text-faint">Latest {release.product.name}</span>
          <span className="block truncate font-display text-lg font-semibold tracking-[-.01em]">v{release.version} · {release.title}</span>
          <span className="block text-xs text-muted">{formatReleaseDate(release.date)}</span>
        </span>
      </a>)}
    </div>

    <div className="mt-14 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter releases by product">
      {[{ id: 'all', name: 'All products' }, ...products].map(product => (
        <button
          key={product.id}
          type="button"
          aria-pressed={filter === product.id}
          onClick={() => choose(product.id)}
          className="rounded-full border-0 bg-white px-4 py-2 text-sm text-ink/75 shadow-[inset_0_0_0_1px_var(--color-line)] transition-colors hover:text-ink aria-pressed:bg-ink aria-pressed:text-white aria-pressed:shadow-none"
        >{product.name}</button>
      ))}
    </div>

    <div className="mt-8 grid gap-5" aria-live="polite">
      {visible.map(release => <ReleaseCard key={release.id} release={release} />)}
      {!visible.length && <p className="m-0 rounded-[28px] bg-surface p-10 text-center text-muted">No releases yet. Check back soon.</p>}
    </div>
  </div>;
}
