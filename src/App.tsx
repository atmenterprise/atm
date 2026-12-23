import { SubscriptionProvider } from './components/Subscription';
import { blogUrl, koonjDownloadUrl, koonjUrl, langbraidUrl, openMarkdownUrl, products, productsUrl, releasesUrl, statusLabels, storageConnectorsUrl, type Product } from './products';
import ReleasesPage from './ReleasesPage';
import { BlogIndex, BlogPostPage } from './BlogPage';
import { posts, type BlogPost } from './blog';
import { latestRelease } from './releases';
import ProductIcon from './components/ProductIcon';
import { useEffect, useLayoutEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Sparkles, Database, Code2, Check, ChevronRight, Mail, CalendarDays, Github, Lightbulb, Megaphone, MessagesSquare } from 'lucide-react';
import { DiscordLogo, discordUrl } from './components/Discord';
import { SiteFooter, SiteHeader } from './components/SiteChrome';
import OpenMarkdown from './OpenMarkdown';
import Koonj from './KoonjPage';
import LangBraid from './LangBraidPage';
import StorageConnectors from './StorageConnectorsPage';
import LegalPage, { type LegalDocument } from './LegalPage';
import { disclaimerUrl, privacyUrl } from './legalUrls';
import BookingDialog, { bookingUrl } from './components/BookingDialog';
import { Badge } from './components/ui/badge';
import { Button } from './components/ui/button';
import { TooltipProvider } from './components/ui/tooltip';
import { cn } from './lib/utils';

const email = 'atmenterprise23@gmail.com';

const foundations = [
  { icon: Sparkles, title: 'AI that does the work.', text: 'We put AI where it removes effort, like the agent bridge in OpenMarkdown, and keep people in control of every change it makes.', tags: ['Generative AI', 'AI agents and MCP', 'Human in the loop'] },
  { icon: Database, title: 'Data with direction.', text: 'Know what you hold, move what you don’t need, and find it again when it matters. That thinking shapes Koonj and everything we build with data.', tags: ['Data engineering', 'Cloud storage', 'Analytics'] },
  { icon: Code2, title: 'Software made to last.', text: 'Clear interfaces, open formats, and practical infrastructure, so our products stay fast, understandable, and affordable to run.', tags: ['Web and desktop apps', 'Open source', 'Cloud deployment'] },
];

const showcases = [
  {
    id: 'koonj',
    tagline: 'Keep every file. Pay less to store it.',
    highlights: [
      'Search one catalog across disks, network shares and object storage',
      'Verify archived files with SHA-256 checksums',
      'Recall archived files from Finder or Windows Explorer',
    ],
    chips: ['Local & NAS', 'SMB', 'S3-compatible', 'MCP'],
    image: `${koonjUrl}images/home.jpg`,
    imageWidth: 2850,
    imageHeight: 1450,
    imageAlt: 'The Koonj console showing storage usage across connected locations',
    primary: { label: 'Download Koonj', href: koonjDownloadUrl },
    secondary: { label: 'Take the product tour', href: koonjUrl },
  },
  {
    id: 'markdown',
    tagline: 'The Markdown editor your AI agent can work in.',
    highlights: [
      'Let Claude Code, Codex or Cursor edit alongside you through the agent bridge',
      'Format from the toolbar and watch the live preview as you type',
      'Export to Markdown, plain text, PDF, Word or HTML',
    ],
    chips: ['Free', 'Open source', 'Runs in your browser', 'MCP'],
    image: `${openMarkdownUrl}images/editor.png`,
    imageWidth: 1440,
    imageHeight: 900,
    imageAlt: 'OpenMarkdown with the formatting toolbar, Markdown source and live preview in split view',
    primary: { label: 'Open the editor', href: 'https://openmarkdown.appsthatmatter.uk/' },
    secondary: { label: 'Explore OpenMarkdown', href: openMarkdownUrl },
  },
  {
    id: 'langbraid',
    tagline: 'AI agents in Java you can put in front of real work.',
    highlights: [
      'Pause for a person’s approval, then resume from any process',
      'Survive a crash without repeating a side effect',
      'Test agents offline and export a record of every step',
    ],
    chips: ['Open source', 'Java 21', 'Claude · OpenAI · Gemini', 'Ollama', 'OpenTelemetry'],
    image: `${langbraidUrl}images/home.png`,
    imageWidth: 2000,
    imageHeight: 690,
    imageAlt: 'Java code that builds a LangBraid support agent, next to the run events it streams, ending with a refund waiting for approval',
    primary: { label: 'Get started', href: `${langbraidUrl}#lb-start` },
    secondary: { label: 'Explore LangBraid', href: langbraidUrl },
  },
  {
    id: 'storage-connectors',
    tagline: 'One storage API. Every place your files live.',
    highlights: [
      '17 connectors and 60 presets, from S3, Azure and SharePoint to SFTP, Dropbox and tape',
      'Install signed bundles in Koonj, or add them to any Java app',
      'Every connector passes the same conformance kit',
    ],
    chips: ['Open source', 'Java 21', 'Signed bundles', 'Works with Koonj'],
    image: `${storageConnectorsUrl}images/catalog.png`,
    imageWidth: 1920,
    imageHeight: 1320,
    imageAlt: 'The storage connector catalog, with a search for stores, groups such as cloud, network protocols and tape, and the stores new in 0.1.3',
    primary: { label: 'Browse the catalog', href: 'https://storage-connectors.appsthatmatter.uk/' },
    secondary: { label: 'Explore storage connectors', href: storageConnectorsUrl },
  },
] as const;

const communityPerks = [
  { icon: MessagesSquare, title: 'Ask and answer', text: 'Get help with Koonj, OpenMarkdown, LangBraid or storage connectors from the people who build and use them.' },
  { icon: Sparkles, title: 'Share what you build', text: 'Show your archives, documents and agents, and see what others are making.' },
  { icon: Lightbulb, title: 'Shape what’s next', text: 'Suggest features, report what gets in your way, and tell us what matters to you.' },
  { icon: Megaphone, title: 'Hear it first', text: 'Release news and updates from the team, as they happen.' },
] as const;

const approachSteps = [
  ['01', 'Start with a real problem.', 'Every product begins with work that is slower or harder than it should be.'],
  ['02', 'Build with purpose.', 'Clear choices, honest trade-offs, and early feedback from the people who will use it.'],
  ['03', 'Keep improving.', 'We ship, listen, and refine, so each release is more useful than the last.'],
] as const;

const shell = 'mx-auto w-full max-w-[1120px] px-5 md:px-6';
const eyebrow = 'm-0 text-xs font-semibold tracking-[.12em] text-faint';
const displayH2 = 'm-0 font-display text-[40px] font-semibold leading-[1.08] tracking-[-.03em] md:text-[56px]';

function StatusPill({ status, dark = false }: { status: Product['status']; dark?: boolean }) {
  return <Badge tone={dark ? 'night' : status === 'available' ? 'positive' : 'brand'}>
    <span className={cn('size-1.5 rounded-full', status === 'available' ? 'bg-[#30d158]' : 'bg-brand')} aria-hidden="true" />{statusLabels[status]}
  </Badge>;
}

function SectionHeading({ label, title, muted, intro, dark = false }: { label: string; title: string; muted?: string; intro?: string; dark?: boolean }) {
  return <div className="mx-auto mb-14 max-w-3xl text-center md:mb-20">
    <p className={cn(eyebrow, dark && 'text-white/50')}>{label}</p>
    <h2 className={cn(displayH2, 'mt-4')}>{title}{muted && <><br /><span className={dark ? 'text-white/45' : 'text-faint'}>{muted}</span></>}</h2>
    {intro && <p className={cn('mx-auto mb-0 mt-5 max-w-2xl text-lg leading-relaxed md:text-xl', dark ? 'text-white/60' : 'text-muted')}>{intro}</p>}
  </div>;
}

function ProductGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {products.map(product => (
        <article className="group relative flex flex-col rounded-[28px] bg-surface p-8 transition-shadow duration-300 hover:shadow-tile md:p-10" key={product.id}>
          <div className="flex items-start justify-between gap-4">
            <ProductIcon product={product} className="size-16 rounded-2xl" />
            <StatusPill status={product.status} />
          </div>
          <p className="m-0 mt-8 text-sm font-medium text-muted">{product.category}</p>
          <h2 className="m-0 mt-1 font-display text-[34px] font-semibold tracking-[-.025em]">
            <a className="after:absolute after:inset-0 after:rounded-[28px] after:content-['']" href={product.url}>{product.name}</a>
          </h2>
          <p className="m-0 mt-3 flex-1 text-[17px] leading-relaxed text-muted">{product.summary}</p>
          <span className="mt-8 inline-flex items-center gap-1 text-[15px] font-medium text-action" aria-hidden="true">
            {product.status === 'available' ? 'Explore product' : 'Preview product'}
            <ChevronRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </span>
        </article>
      ))}
    </div>
  );
}

function ProductShowcase() {
  return <div className="grid gap-5">
    {showcases.map((showcase, index) => {
      const product = products.find(item => item.id === showcase.id)!;
      const dark = index % 2 === 1;
      return <article
        key={showcase.id}
        className={cn('relative overflow-hidden rounded-[32px] px-6 pt-14 text-center md:px-12 md:pt-20', dark ? 'bg-night text-white' : 'bg-surface text-ink')}
      >
        <div className="flex items-center justify-center gap-3">
          <span className={cn('text-xs font-semibold tracking-[.12em]', dark ? 'text-white/40' : 'text-faint')}>0{index + 1}</span>
          <StatusPill status={product.status} dark={dark} />
        </div>
        <ProductIcon product={product} className="mx-auto mt-8 size-16 rounded-[18px] shadow-[0_8px_24px_-8px_rgb(0_0_0/.35)] md:size-[72px] md:rounded-[20px]" />
        <h3 className="m-0 mt-5 font-display text-[44px] font-semibold leading-none tracking-[-.035em] md:text-[64px]">
          <a href={product.url}>{product.name}</a>
        </h3>
        <p className={cn('m-0 mt-3 text-sm font-medium', dark ? 'text-white/50' : 'text-muted')}>{product.category}</p>
        <p className="mx-auto mb-0 mt-6 max-w-2xl font-display text-2xl font-semibold leading-snug tracking-[-.02em] md:text-[32px]">{showcase.tagline}</p>
        <p className={cn('mx-auto mb-0 mt-4 max-w-xl text-[17px] leading-relaxed', dark ? 'text-white/60' : 'text-muted')}>{product.summary}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <Button asChild size="lg" variant={dark ? 'light' : 'primary'}>
            <a href={showcase.primary.href}>{showcase.primary.label} <ArrowRight aria-hidden="true" /></a>
          </Button>
          <a className={cn('inline-flex items-center gap-1 text-[17px] underline-offset-4 hover:underline', dark ? 'text-[#2997ff]' : 'text-action')} href={showcase.secondary.href}>
            {showcase.secondary.label} <ChevronRight size={17} aria-hidden="true" />
          </a>
        </div>
        <ul className="mx-auto mb-0 mt-12 grid max-w-4xl list-none gap-3 p-0 text-left md:grid-cols-3">
          {showcase.highlights.map(item => (
            <li key={item} className={cn('flex gap-3 rounded-2xl p-4 text-[15px] leading-snug', dark ? 'bg-white/[.06] text-white/85' : 'bg-white text-ink/85')}>
              <Check size={16} className={cn('mt-0.5 shrink-0', dark ? 'text-[#30d158]' : 'text-koonj')} aria-hidden="true" />{item}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {showcase.chips.map(chip => <Badge key={chip} tone={dark ? 'night' : 'neutral'} className={cn('px-3 py-1.5', !dark && 'bg-white')}>{chip}</Badge>)}
        </div>
        <a className="group mx-auto mt-14 block max-w-[980px] md:mt-16" href={product.url} tabIndex={-1} aria-hidden="true">
          <div className={cn('overflow-hidden rounded-t-[18px] p-2 pb-0 shadow-shot transition-transform duration-500 ease-out group-hover:-translate-y-1.5', dark ? 'bg-[#2a2a2c]' : 'bg-white')}>
            <div className="flex gap-1.5 px-2 pb-2 pt-1" aria-hidden="true">
              <i className="size-2.5 rounded-full bg-[#ff5f57]" /><i className="size-2.5 rounded-full bg-[#febc2e]" /><i className="size-2.5 rounded-full bg-[#28c840]" />
            </div>
            <img className="block h-auto w-full rounded-t-[10px]" src={showcase.image} width={showcase.imageWidth} height={showcase.imageHeight} alt={showcase.imageAlt} loading="lazy" />
          </div>
        </a>
      </article>;
    })}
  </div>;
}

function HeroArt() {
  return <div className="relative mx-auto mt-16 aspect-[4/5] max-w-[1080px] overflow-hidden rounded-[32px] bg-night text-white sm:aspect-[16/8] md:mt-20" role="img" aria-label="Connected AI, data, and engineering layers that power every Apps That Matter product">
    <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_45%,rgb(255_222_89/.22),transparent_70%)]" />
    <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgb(255_255_255/.06)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.06)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(70%_70%_at_50%_50%,black,transparent)]" />
    <div className="absolute left-1/2 top-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
    <div className="absolute left-1/2 top-1/2 size-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
    <div className="absolute inset-x-6 top-6 flex justify-between text-[11px] font-semibold tracking-[.14em] text-white/45 md:inset-x-8 md:top-8">
      <span>HOW OUR PRODUCTS ARE MADE</span><span>01 — ∞</span>
    </div>
    <div className="absolute left-1/2 top-1/2 flex w-[min(78%,340px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2.5">
      <div className="flex w-full items-center gap-4 rounded-2xl border border-white/15 bg-white/[.08] px-5 py-4 backdrop-blur-md">
        <Sparkles size={34} strokeWidth={1.3} className="text-brand" /><span className="text-xs font-semibold tracking-[.16em]">INTELLIGENCE</span>
      </div>
      <div className="flex w-[88%] items-center gap-4 rounded-2xl border border-white/12 bg-white/[.06] px-5 py-3.5 backdrop-blur-md">
        <Database size={26} strokeWidth={1.4} className="text-white/85" /><span className="text-xs font-semibold tracking-[.16em] text-white/85">DATA</span>
      </div>
      <div className="flex w-[76%] items-center gap-4 rounded-2xl border border-white/10 bg-white/[.04] px-5 py-3 backdrop-blur-md">
        <Code2 size={22} strokeWidth={1.4} className="text-white/70" /><span className="text-xs font-semibold tracking-[.16em] text-white/70">ENGINEERING</span>
      </div>
    </div>
    <div className="absolute left-[6%] top-[30%] hidden items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 text-[13px] text-white/80 backdrop-blur-md sm:flex"><span className="size-1.5 rounded-full bg-brand" /> Ideas into intelligence</div>
    <div className="absolute bottom-[26%] right-[6%] hidden items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 text-[13px] text-white/80 backdrop-blur-md sm:flex"><span className="size-1.5 rounded-full bg-[#2997ff]" /> Connected by data</div>
    <div className="absolute inset-x-6 bottom-6 flex items-center justify-between text-[11px] font-semibold tracking-[.14em] text-white/45 md:inset-x-8 md:bottom-8">
      <span className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-[#30d158]" /> BUILT FOR REAL WORK</span><ArrowUpRight size={18} />
    </div>
  </div>;
}

type Page = 'home' | 'products' | 'releases' | 'blog' | LegalDocument;

const sitePages = new Map<string, Page>([
  [productsUrl, 'products'],
  [releasesUrl, 'releases'],
  [blogUrl, 'blog'],
  [privacyUrl, 'privacy'],
  [disclaimerUrl, 'disclaimer'],
]);

function SitePage({ page, post }: { page: Page; post?: BlogPost }) {
  const isHome = page === 'home';
  const [bookingOpen, setBookingOpen] = useState(false);
  const [active, setActive] = useState('');
  const [interest, setInterest] = useState('Our products');
  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }); }, { rootMargin: '-20% 0px -50% 0px' });
    ['hero', 'products', 'capabilities', 'about', 'community', 'contact'].forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [isHome]);
  const mailto = `mailto:${email}?subject=${encodeURIComponent(`Hello Apps That Matter: ${interest}`)}&body=${encodeURIComponent(`Hi Apps That Matter,\n\nI'd like to talk about ${interest.toLocaleLowerCase()}.\n\nHere's what I have in mind:\n\nBest,\n`)}`;
  const openBooking = (event: React.MouseEvent) => { event.preventDefault(); setBookingOpen(true); };
  const homePath = isHome ? '' : import.meta.env.BASE_URL;

  return <div className="min-h-dvh bg-white font-sans text-ink">
    <a className="fixed left-4 top-[-100px] z-[100] rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-white focus:top-3" href="#main" onClick={event => {
      event.preventDefault();
      document.getElementById('main')?.focus();
    }}>Skip to content</a>
    <SiteHeader homePath={homePath} active={page === 'blog' ? 'blog' : active} onBook={() => setBookingOpen(true)} />
    <main id="main" tabIndex={-1} className="outline-none">
      {(page === 'privacy' || page === 'disclaimer') && <LegalPage kind={page} />}
      {page === 'releases' && <ReleasesPage />}
      {page === 'blog' && (post ? <BlogPostPage post={post} /> : <BlogIndex />)}
      {page === 'products' && (
        <div className={cn(shell, 'py-20 md:py-28')}>
          <div className="mb-14 text-center">
            <h1 className="m-0 font-display text-[48px] font-semibold tracking-[-.035em] md:text-[72px]">Products</h1>
            <p className="m-0 mt-3 text-xl text-muted md:text-2xl">Explore Koonj, OpenMarkdown, LangBraid and storage connectors.</p>
          </div>
          <ProductGrid />
        </div>
      )}
      {isHome && <>
        <section id="hero" className="overflow-hidden pb-6 pt-16 md:pt-24">
          <div className={cn(shell, 'text-center')}>
            {latestRelease && <a href={`${releasesUrl}#${latestRelease.id}`} className="mb-8 inline-flex max-w-full items-center gap-2 rounded-full bg-surface py-1.5 pl-1.5 pr-4 text-[13px] text-ink/80 transition-colors hover:bg-hairline">
              <Badge tone="brand">New</Badge>
              <span className="truncate">{latestRelease.product.name} {latestRelease.version}: {latestRelease.title}</span>
              <ChevronRight size={14} className="shrink-0 text-faint" aria-hidden="true" />
            </a>}
            <p className={cn(eyebrow, 'flex items-center justify-center gap-2')}><span className="size-1.5 rounded-full bg-brand" /> AN INDEPENDENT PRODUCT STUDIO</p>
            <h1 className="mx-auto mb-0 mt-6 max-w-4xl font-display text-[48px] font-semibold leading-[1.04] tracking-[-.04em] sm:text-[64px] md:text-[84px]">
              Big ideas.<br />Real intelligence.<br /><span className="bg-gradient-to-r from-[#a06a00] via-[#d08a00] to-[#e0561b] bg-clip-text text-transparent">Built to matter.</span>
            </h1>
            <p className="mx-auto mb-0 mt-7 max-w-2xl text-lg leading-relaxed text-muted md:text-[21px]">Apps That Matter builds AI-powered software for the way people actually work. Use Koonj to manage your files, OpenMarkdown to edit your documents, LangBraid to build AI agents in Java and storage connectors to reach any storage.</p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
              <Button asChild size="lg"><a href="#products">Explore our products <ArrowRight aria-hidden="true" /></a></Button>
              <a className="inline-flex items-center gap-1 text-[17px] text-action underline-offset-4 hover:underline" href={openMarkdownUrl}>Try OpenMarkdown free <ChevronRight size={17} aria-hidden="true" /></a>
            </div>
            <p className="m-0 mt-8 inline-flex items-center gap-3 text-[11px] font-semibold tracking-[.14em] text-faint"><span className="h-px w-6 bg-line" /> 4 PRODUCTS AVAILABLE <span className="h-px w-6 bg-line" /></p>
            <HeroArt />
          </div>
        </section>
        <div className="py-10">
          <div className={cn(shell, 'flex flex-col items-center gap-5 md:flex-row md:justify-center md:gap-8')}>
            <span className={eyebrow}>WHAT EVERY PRODUCT IS BUILT ON</span>
            <div className="flex flex-col items-center justify-center gap-x-5 gap-y-2 text-[15px] font-medium sm:flex-row sm:flex-wrap">
              <span className="inline-flex items-center gap-2"><Sparkles size={17} className="text-brand-ink" aria-hidden="true" /> Artificial intelligence</span>
              <span className="hidden text-line sm:inline" aria-hidden="true">+</span>
              <span className="inline-flex items-center gap-2"><Database size={17} className="text-markdown" aria-hidden="true" /> Data engineering</span>
              <span className="hidden text-line sm:inline" aria-hidden="true">+</span>
              <span className="inline-flex items-center gap-2"><Code2 size={17} className="text-koonj" aria-hidden="true" /> Thoughtful software</span>
            </div>
          </div>
        </div>
        <section id="products" className="py-20 md:py-28">
          <div className="mx-auto w-full max-w-[1280px] px-3 md:px-6">
            <SectionHeading
              label="01 / OUR PRODUCTS"
              title="Software for the work"
              muted="that matters most."
              intro="Four products, all available now. Koonj keeps your files under control. OpenMarkdown gives you and your AI agent one place to write. LangBraid lets Java teams build AI agents they can trust. Storage connectors let Koonj, and your own Java apps, reach any storage."
            />
            <ProductShowcase />
          </div>
        </section>
        <section id="capabilities" className="bg-surface py-20 md:py-28">
          <div className={shell}>
            <SectionHeading label="02 / HOW WE BUILD" title="Technology is the tool." muted="People are the point." intro="Every product we make stands on the same three foundations." />
            <div className="grid gap-5 md:grid-cols-3">
              {foundations.map(({ icon: Icon, title, text, tags }, i) => (
                <article className="flex flex-col rounded-[28px] bg-white p-8 transition-shadow duration-300 hover:shadow-tile" key={title}>
                  <div className="flex items-center justify-between">
                    <span className={cn('grid size-12 place-items-center rounded-2xl', ['bg-[#fff6cc] text-brand-ink', 'bg-[#e6eef4] text-markdown', 'bg-[#edf2e4] text-koonj'][i])}><Icon size={24} strokeWidth={1.6} aria-hidden="true" /></span>
                    <span className="text-xs font-semibold tracking-[.12em] text-faint">0{i + 1}</span>
                  </div>
                  <h3 className="m-0 mt-8 font-display text-2xl font-semibold tracking-[-.02em]">{title}</h3>
                  <p className="m-0 mt-3 flex-1 text-[15px] leading-relaxed text-muted">{text}</p>
                  <ul className="m-0 mt-7 grid list-none gap-2.5 border-t border-hairline p-0 pt-6">
                    {tags.map(tag => <li className="flex items-center gap-2.5 text-sm text-ink/80" key={tag}><Check size={14} className="text-faint" aria-hidden="true" />{tag}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="about" className="py-20 md:py-28">
          <div className={cn(shell, 'grid items-center gap-12 md:grid-cols-2 md:gap-16')}>
            <div>
              <p className={eyebrow}>03 / THE PEOPLE BEHIND THE PRODUCTS</p>
              <h2 className={cn(displayH2, 'mt-4')}>A small studio.<br /><span className="text-faint">A personal commitment.</span></h2>
              <p className="m-0 mt-6 text-lg leading-relaxed text-muted">ATM stands for Apps That Matter. That’s how we approach every product: make technology useful, keep it understandable, and build around the people who use it.</p>
              <p className="m-0 mt-4 text-lg leading-relaxed text-muted">Led by Rishu Shrivastava, Apps That Matter brings together AI, data engineering, and software craft to turn real problems into products people can rely on.</p>
              <a className="mt-6 inline-flex items-center gap-1 text-[17px] text-action underline-offset-4 hover:underline" href="https://www.linkedin.com/in/rishushrivastava/" target="_blank" rel="noreferrer">Meet the founder <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
            <div className="rounded-[28px] bg-surface p-8 md:p-10">
              <p className={eyebrow}>HOW A PRODUCT TAKES SHAPE</p>
              <ol className="m-0 mt-6 grid list-none gap-0 p-0">
                {approachSteps.map(([n, title, text]) => (
                  <li className="flex gap-5 border-b border-line/60 py-6 last:border-0 last:pb-0" key={n}>
                    <span className="w-11 shrink-0 font-display text-[32px] font-semibold leading-none tracking-[-.03em] text-line">{n}</span>
                    <div>
                      <h3 className="m-0 text-lg font-semibold tracking-[-.01em]">{title}</h3>
                      <p className="m-0 mt-1.5 text-[15px] leading-relaxed text-muted">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
        <section id="community" className="pb-20 md:pb-28">
          <div className="mx-auto w-full max-w-[1280px] px-3 md:px-6">
            <div className="relative overflow-hidden rounded-[32px] bg-surface px-6 py-14 md:px-16 md:py-20">
              <div className="pointer-events-none absolute -left-40 -bottom-48 size-[520px] rounded-full bg-[radial-gradient(circle,rgb(88_101_242/.14),transparent_65%)]" />
              <div className="relative grid items-center gap-12 md:grid-cols-[1fr_1.1fr] md:gap-16">
                <div>
                  <p className={cn(eyebrow, 'inline-flex items-center gap-2')}><span className="size-1.5 rounded-full bg-[#5865f2]" /> 04 / COMMUNITY</p>
                  <h2 className={cn(displayH2, 'mt-5')}>Join the community.<br /><span className="text-faint">Build alongside us.</span></h2>
                  <p className="m-0 mt-6 text-lg leading-relaxed text-muted">Meet the people who make and use Apps That Matter products. Ask questions, share what you’re working on, and help decide what we build next.</p>
                  <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                    <Button asChild size="lg" className="bg-[#5865f2] hover:bg-[#4752c4] [&_svg]:size-5">
                      <a href={discordUrl} target="_blank" rel="noreferrer"><DiscordLogo /> Join us on Discord</a>
                    </Button>
                    <a className="inline-flex items-center gap-1.5 text-[17px] text-action underline-offset-4 hover:underline" href="https://github.com/atmenterprise" target="_blank" rel="noreferrer"><Github size={17} aria-hidden="true" /> Follow on GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
                  </div>
                  <p className="m-0 mt-5 text-sm text-faint">Free to join. Open to everyone.</p>
                </div>
                <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
                  {communityPerks.map(({ icon: Icon, title, text }) => (
                    <li key={title} className="rounded-3xl bg-white p-6 transition-shadow duration-300 hover:shadow-tile">
                      <span className="grid size-10 place-items-center rounded-xl bg-[#eef0fe] text-[#4752c4]"><Icon size={20} strokeWidth={1.7} aria-hidden="true" /></span>
                      <h3 className="m-0 mt-5 text-[17px] font-semibold tracking-[-.01em]">{title}</h3>
                      <p className="m-0 mt-1.5 text-[15px] leading-relaxed text-muted">{text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section id="contact" className="pb-20 md:pb-28">
          <div className="mx-auto w-full max-w-[1280px] px-3 md:px-6">
            <div className="relative overflow-hidden rounded-[32px] bg-night px-6 py-14 text-white md:px-16 md:py-20">
              <div className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-[radial-gradient(circle,rgb(255_222_89/.18),transparent_65%)]" />
              <div className="relative grid items-center gap-12 md:grid-cols-[1.1fr_1fr] md:gap-16">
                <div>
                  <p className={cn(eyebrow, 'inline-flex items-center gap-2 text-white/50')}><span className="size-1.5 rounded-full bg-brand" /> LET’S MAKE SOMETHING MATTER</p>
                  <h2 className={cn(displayH2, 'mt-5')}>Questions, ideas,<br />or feedback? Say <span className="text-brand">hello.</span></h2>
                  <p className="m-0 mt-6 text-lg leading-relaxed text-white/60">Ask about a product, share feedback,<br />or tell us about a problem worth solving.</p>
                </div>
                <div className="rounded-[24px] bg-white/[.06] p-6 ring-1 ring-white/10 backdrop-blur md:p-8">
                  <Button asChild size="lg" variant="light" className="w-full">
                    <a href={bookingUrl} aria-haspopup="dialog" onClick={openBooking}>Book a 30-minute call <CalendarDays aria-hidden="true" /></a>
                  </Button>
                  <div className="my-6 flex items-center gap-4 text-[13px] text-white/40"><span className="h-px flex-1 bg-white/15" /><span>or send us an email</span><span className="h-px flex-1 bg-white/15" /></div>
                  <fieldset className="m-0 border-0 p-0">
                    <legend className="mb-3 p-0 text-[11px] font-semibold tracking-[.12em] text-white/50">I’D LIKE TO TALK ABOUT</legend>
                    <div className="flex flex-wrap gap-2">
                      {['Our products', 'Feedback', 'Something else'].map(item => (
                        <button
                          key={item}
                          type="button"
                          aria-pressed={interest === item}
                          onClick={() => setInterest(item)}
                          className="rounded-full border-0 px-4 py-2 text-sm text-white/80 ring-1 ring-white/20 transition-colors hover:ring-white/40 aria-pressed:bg-white aria-pressed:text-ink aria-pressed:ring-white"
                        >{item}</button>
                      ))}
                    </div>
                  </fieldset>
                  <Button asChild size="lg" variant="outlineLight" className="mt-6 w-full">
                    <a href={mailto}>Start a conversation <ArrowUpRight aria-hidden="true" /></a>
                  </Button>
                  <a className="mt-5 flex items-center justify-center gap-2 text-sm text-white/60 transition-colors hover:text-white" href={`mailto:${email}`}><Mail size={15} aria-hidden="true" />{email}</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </>}
    </main>
    <SiteFooter homePath={homePath} />
    {bookingOpen && <BookingDialog onClose={() => setBookingOpen(false)} />}
  </div>;
}

function RoutedPage({ path }: { path: string }) {
  const page = sitePages.get(path) ?? 'home';

  useLayoutEffect(() => {
    const id = window.location.hash.slice(1) === 'projects' ? 'products' : window.location.hash.slice(1);
    const anchor = id ? document.getElementById(id) : null;
    anchor?.scrollIntoView({ behavior: 'instant' });
  }, [path]);

  if (path === openMarkdownUrl) return <OpenMarkdown />;
  if (path === koonjUrl) return <Koonj page="overview" />;
  if (path === koonjDownloadUrl) return <Koonj page="download" />;
  if (path === langbraidUrl) return <LangBraid />;
  if (path === storageConnectorsUrl) return <StorageConnectors />;
  const post = posts.find(item => item.url === path);
  if (post) return <SitePage page="blog" post={post} />;
  return <SitePage page={page} />;
}

export default function App({ path }: { path: string }) {
  return <TooltipProvider delayDuration={300}><SubscriptionProvider><RoutedPage path={path} /></SubscriptionProvider></TooltipProvider>;
}
