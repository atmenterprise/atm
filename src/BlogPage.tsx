import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { blogTags, posts, tagSlug, tagUrl, type BlogBlock, type BlogPost, type BlogSource } from './blog';
import { publicationUrl, SubstackLogo } from './components/Substack';
import { wordpressUrl } from './components/SiteChrome';
import wordpressIcon from './assets/wordpress.svg';
import { Badge } from './components/ui/badge';
import { Button } from './components/ui/button';
import { blogUrl } from './products';
import { formatReleaseDate } from './releases';
import { InlineMarkdown } from './ReleasesPage';
import { cn } from './lib/utils';

const textLink = 'text-action underline-offset-4 hover:underline';

function SourceIcon({ name, inverted }: { name: BlogSource['name']; inverted?: boolean }) {
  return name === 'Substack'
    ? <SubstackLogo />
    : <img src={wordpressIcon} width="16" height="16" alt="" className={cn('size-4', inverted && 'brightness-0 invert')} />;
}

function Tags({ tags }: { tags: string[] }) {
  return <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0" aria-label="Tags">
    {tags.map(tag => <li key={tag}>
      <a href={tagUrl(tag)} className="relative z-10 block rounded-full"><Badge className="transition-colors hover:bg-hairline hover:text-ink">{tag}</Badge></a>
    </li>)}
  </ul>;
}

function PostCard({ post, featured, eager }: { post: BlogPost; featured?: boolean; eager?: boolean }) {
  return <article className={cn(
    'group relative flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[inset_0_0_0_1px_var(--color-hairline)] transition-shadow hover:shadow-tile',
    featured && 'md:col-span-2 md:grid md:grid-cols-[1.25fr_1fr] md:items-center',
  )}>
    <div className={cn('overflow-hidden border-b border-hairline bg-surface', featured && 'md:h-full md:border-b-0 md:border-r')}>
      <img
        src={post.cover}
        alt={post.coverAlt}
        width="1200"
        height="630"
        loading={eager ? 'eager' : 'lazy'}
        className={cn('aspect-[1200/630] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]', featured && 'md:h-full md:object-contain md:bg-white')}
      />
    </div>
    <div className={cn('flex flex-1 flex-col p-6 md:p-7', featured && 'md:p-9')}>
      <p className="m-0 text-xs text-faint"><time dateTime={post.date}>{formatReleaseDate(post.date)}</time> · {post.sources.map(source => source.name).join(' and ')}</p>
      <h2 className={cn('m-0 mt-2.5 font-display text-[22px] font-semibold leading-tight tracking-[-.02em]', featured && 'md:text-[30px]')}>
        <a href={post.url} className="after:absolute after:inset-0 after:rounded-[28px] after:content-['']">{post.title}</a>
      </h2>
      <p className="m-0 mb-5 mt-3 text-[15px] leading-relaxed text-muted">{post.excerpt}</p>
      <div className="mt-auto"><Tags tags={post.tags} /></div>
    </div>
  </article>;
}

export function BlogIndex() {
  const [filter, setFilter] = useState('all');
  useEffect(() => {
    const read = () => {
      const requested = new URLSearchParams(window.location.search).get('tag');
      setFilter(blogTags.some(tag => tag.slug === requested) ? requested! : 'all');
    };
    read();
    window.addEventListener('popstate', read);
    return () => window.removeEventListener('popstate', read);
  }, []);
  const choose = (slug: string) => {
    setFilter(slug);
    window.history.replaceState(null, '', slug === 'all' ? blogUrl : `${blogUrl}?tag=${slug}`);
  };
  // Tags used once would make a wall of buttons, so they only appear when chosen from a post.
  const filters = blogTags.filter(tag => tag.count > 1 || tag.slug === filter);
  const visible = posts.filter(post => filter === 'all' || post.tags.some(tag => tagSlug(tag) === filter));

  return <div className="mx-auto w-full max-w-[1120px] px-5 py-20 md:px-6 md:py-28">
    <div className="text-center">
      <h1 className="m-0 font-display text-[48px] font-semibold tracking-[-.035em] md:text-[72px]">Blog</h1>
      <p className="mx-auto m-0 mt-3 max-w-2xl text-xl text-muted md:text-2xl">Highlights from our writing on AI, data and the products we build.</p>
      <p className="m-0 mt-5 text-[15px] text-muted">Read the full articles on <a className={textLink} href={publicationUrl}>Substack</a> and <a className={textLink} href={wordpressUrl}>Tech Spaghetti</a>.</p>
    </div>

    <div className="mt-12 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter posts by tag">
      {[{ slug: 'all', name: 'All posts' }, ...filters].map(tag => <button
        key={tag.slug}
        type="button"
        aria-pressed={filter === tag.slug}
        onClick={() => choose(tag.slug)}
        className="rounded-full border-0 bg-white px-4 py-2 text-sm text-ink/75 shadow-[inset_0_0_0_1px_var(--color-line)] transition-colors hover:text-ink aria-pressed:bg-ink aria-pressed:text-white aria-pressed:shadow-none"
      >{tag.name}</button>)}
    </div>

    <p className="sr-only" role="status">{visible.length} {visible.length === 1 ? 'post' : 'posts'}</p>
    <div className="mt-10 grid gap-5 md:grid-cols-2">
      {visible.map((post, index) => <PostCard key={post.slug} post={post} featured={index === 0 && visible.length % 2 === 1} eager={index < 2} />)}
    </div>
  </div>;
}

function Block({ block }: { block: BlogBlock }) {
  if (block.type === 'heading') return <h2 className="m-0 mt-5 font-display text-[26px] font-semibold leading-tight tracking-[-.02em]"><InlineMarkdown text={block.text} /></h2>;
  if (block.type === 'quote') return <blockquote className="m-0 border-l-[3px] border-brand pl-5 text-[19px] leading-relaxed text-ink"><InlineMarkdown text={block.text} /></blockquote>;
  if (block.type === 'list') {
    const List = block.ordered ? 'ol' : 'ul';
    return <List className={cn('m-0 grid gap-2.5 pl-6 marker:text-faint', block.ordered ? 'list-decimal' : 'list-disc')}>
      {block.items.map((item, index) => <li key={index} className="pl-1"><InlineMarkdown text={item} /></li>)}
    </List>;
  }
  return <p className="m-0"><InlineMarkdown text={block.text} /></p>;
}

export function BlogPostPage({ post }: { post: BlogPost }) {
  const related = posts
    .filter(other => other !== post)
    .map(other => ({ other, shared: other.tags.filter(tag => post.tags.some(own => tagSlug(own) === tagSlug(tag))).length }))
    .sort((a, b) => b.shared - a.shared)
    .slice(0, 2)
    .map(({ other }) => other);

  return <>
    <article className="mx-auto w-full max-w-[760px] px-5 pb-20 pt-12 md:px-6 md:pt-16">
      <a href={blogUrl} className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"><ArrowLeft size={15} aria-hidden="true" /> All posts</a>
      <header className="mt-8">
        <p className="m-0 text-sm text-faint"><time dateTime={post.date}>{formatReleaseDate(post.date)}</time></p>
        <h1 className="m-0 mt-3 font-display text-[36px] font-semibold leading-[1.1] tracking-[-.03em] md:text-[48px]">{post.title}</h1>
        <p className="m-0 mb-6 mt-5 text-xl leading-relaxed text-muted">{post.excerpt}</p>
        <Tags tags={post.tags} />
      </header>
      <img src={post.cover} alt={post.coverAlt} width="1200" height="630" className="mt-9 h-auto w-full rounded-[22px] border border-hairline" />
      <div className="mt-10 grid gap-5 text-[17px] leading-relaxed text-ink/85">
        {post.blocks.map((block, index) => <Block key={index} block={block} />)}
      </div>
      <aside aria-labelledby="full-article" className="mt-12 rounded-[28px] bg-surface p-7 md:p-9">
        <h2 id="full-article" className="m-0 font-display text-2xl font-semibold tracking-[-.02em]">Read the full article</h2>
        <p className="m-0 mt-2 text-[15px] text-muted">These are the highlights. The full article is on {post.sources.map(source => source.name).join(' and ')}.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {post.sources.map((source, index) => <Button key={source.name} asChild size="lg" variant={index ? 'secondary' : 'primary'}>
            <a href={source.href}><SourceIcon name={source.name} inverted={!index} /> Read on {source.name} <ArrowUpRight aria-hidden="true" /></a>
          </Button>)}
        </div>
      </aside>
    </article>
    {related.length > 0 && <section aria-labelledby="more-posts" className="border-t border-hairline">
      <div className="mx-auto w-full max-w-[1120px] px-5 py-16 md:px-6">
        <h2 id="more-posts" className="m-0 mb-7 font-display text-[28px] font-semibold tracking-[-.025em]">More from the blog</h2>
        <div className="grid gap-5 md:grid-cols-2">{related.map(other => <PostCard key={other.slug} post={other} />)}</div>
      </div>
    </section>}
  </>;
}
