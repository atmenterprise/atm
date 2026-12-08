import { SubscriptionProvider } from './components/Subscription';
import { koonjDownloadUrl, koonjUrl, openMarkdownUrl, products, productsUrl, statusLabels, type Product } from './products';
import ProductIcon from './components/ProductIcon';
import { useEffect, useLayoutEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Sparkles, Database, Code2, Check, Mail, CalendarDays } from 'lucide-react';
import { SiteFooter, SiteHeader } from './components/SiteChrome';
import OpenMarkdown from './OpenMarkdown';
import Koonj from './KoonjPage';
import LegalPage, { type LegalDocument } from './LegalPage';
import { disclaimerUrl, privacyUrl } from './legalUrls';
import BookingDialog, { bookingUrl } from './components/BookingDialog';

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
] as const;

function StatusPill({ status }: { status: Product['status'] }) {
  return <span className={`atm-status atm-status-${status}`}>
    <span className="atm-status-dot" aria-hidden="true" />{statusLabels[status]}
  </span>;
}

function ProductGrid() {
  return (
    <div className="services-grid product-grid">
      {products.map(product => (
        <article className="service product-tile" key={product.id}>
          <div className="service-top product-tile-top">
            <div className="service-icon"><ProductIcon product={product} /></div>
            <p className="product-tile-category">{product.category}</p>
          </div>
          <StatusPill status={product.status} />
          <h2><a className="product-tile-link" href={product.url}>{product.name}</a></h2>
          <p className="product-tile-summary">{product.summary}</p>
          <div className="product-tile-footer">
            <span className="text-link" aria-hidden="true">{product.status === 'available' ? 'Explore product' : 'Preview product'}</span>
          </div>
        </article>
      ))}
    </div>
  );
}

function ProductShowcase() {
  return <div className="showcase-list">
    {showcases.map((showcase, index) => {
      const product = products.find(item => item.id === showcase.id)!;
      return <article className={`featured-product featured-${showcase.id}${index % 2 ? ' featured-reverse' : ''}`} key={showcase.id}>
        <div className="featured-product-copy">
          <div className="featured-product-meta">
            <span className="featured-product-index">0{index + 1}</span>
            <StatusPill status={product.status} />
          </div>
          <div className="featured-product-name">
            <ProductIcon product={product} />
            <div>
              <h3><a href={product.url}>{product.name}</a></h3>
              <p>{product.category}</p>
            </div>
          </div>
          <p className="featured-product-tagline">{showcase.tagline}</p>
          <p className="featured-product-summary">{product.summary}</p>
          <ul>
            {showcase.highlights.map(item => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}
          </ul>
          <div className="featured-product-chips">{showcase.chips.map(chip => <span key={chip}>{chip}</span>)}</div>
          <div className="featured-product-actions">
            <a className="button" href={showcase.primary.href}>{showcase.primary.label} <ArrowRight size={17} /></a>
            <a className="text-link" href={showcase.secondary.href}>{showcase.secondary.label} <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <a className="featured-product-visual" href={product.url} tabIndex={-1} aria-hidden="true">
          <span className="featured-product-window" aria-hidden="true"><i /><i /><i /></span>
          <img src={showcase.image} width={showcase.imageWidth} height={showcase.imageHeight} alt={showcase.imageAlt} loading="lazy" />
        </a>
      </article>;
    })}
  </div>;
}

type Page = 'home' | 'products' | LegalDocument;

const sitePages = new Map<string, Page>([
  [productsUrl, 'products'],
  [privacyUrl, 'privacy'],
  [disclaimerUrl, 'disclaimer'],
]);

function SitePage({ page }: { page: Page }) {
  const isHome = page === 'home';
  const [bookingOpen, setBookingOpen] = useState(false);
  const [active, setActive] = useState('');
  const [interest, setInterest] = useState('Our products');
  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }); }, { rootMargin: '-20% 0px -50% 0px' });
    ['hero', 'products', 'capabilities', 'about', 'contact'].forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [isHome]);
  const mailto = `mailto:${email}?subject=${encodeURIComponent(`Hello Apps That Matter: ${interest}`)}&body=${encodeURIComponent(`Hi Apps That Matter,\n\nI'd like to talk about ${interest.toLocaleLowerCase()}.\n\nHere's what I have in mind:\n\nBest,\n`)}`;
  const openBooking = (event: React.MouseEvent) => { event.preventDefault(); setBookingOpen(true); };
  const homePath = isHome ? '' : import.meta.env.BASE_URL;

  return <div className="site-shell">
    <a className="skip-link" href="#main" onClick={event => {
      event.preventDefault();
      document.getElementById('main')?.focus();
    }}>Skip to content</a>
    <SiteHeader homePath={homePath} active={active} onBook={() => setBookingOpen(true)} />
    <main id="main" tabIndex={-1} className={isHome ? undefined : 'products-page'}>
      {(page === 'privacy' || page === 'disclaimer') && <LegalPage kind={page} />}
      {page === 'products' && (
        <div className="container section">
          <h1>Products</h1>
          <p className="page-intro">Explore Koonj and OpenMarkdown.</p>
          <ProductGrid />
        </div>
      )}
      {isHome && <>
      <section id="hero" className="hero container"><div className="hero-copy"><div className="eyebrow"><span className="status-dot" /> AN INDEPENDENT PRODUCT STUDIO</div><h1>Big ideas.<br />Real intelligence.<br /><span>Built to matter.</span></h1><p>Apps That Matter builds AI-powered software for the way people actually work. Use Koonj to manage your files and OpenMarkdown to edit your documents.</p><div className="hero-actions"><a className="button" href="#products">Explore our products <ArrowRight size={18} /></a><a className="text-link" href={openMarkdownUrl}>Try OpenMarkdown free <ArrowUpRight size={17} /></a></div><div className="hero-note"><span className="small-line" /> 2 PRODUCTS AVAILABLE</div></div><div className="hero-art" role="img" aria-label="Connected AI, data, and engineering layers that power every Apps That Matter product"><div className="art-grid" /><div className="art-topline"><span>HOW OUR PRODUCTS ARE MADE</span><span>01 — ∞</span></div><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="art-core"><div className="core-top"><Sparkles size={45} strokeWidth={1.2} /><span>INTELLIGENCE</span></div><div className="core-middle"><Database size={31} strokeWidth={1.3} /><span>DATA</span></div><div className="core-bottom"><Code2 size={26} strokeWidth={1.3} /><span>ENGINEERING</span></div></div><div className="art-label label-ai"><span /> Ideas into intelligence</div><div className="art-label label-data"><span /> Connected by data</div><div className="art-bottomline"><span><span className="status-dot" /> BUILT FOR REAL WORK</span><ArrowUpRight size={20} /></div></div></section>
      <div className="focus-strip"><div className="container"><span>WHAT EVERY PRODUCT IS BUILT ON</span><div><Sparkles size={17} /> Artificial intelligence</div><span className="strip-plus">+</span><div><Database size={17} /> Data engineering</div><span className="strip-plus">+</span><div><Code2 size={17} /> Thoughtful software</div></div></div>
      <section id="products" className="projects-section">
        <div className="container section">
          <div className="section-heading">
            <div><div className="eyebrow">01 / OUR PRODUCTS</div><h2>Software for the work<br /><span>that matters most.</span></h2></div>
            <p>Two products, both available now. Koonj keeps your files under control. OpenMarkdown gives you and your AI agent one place to write.</p>
          </div>
          <ProductShowcase />
        </div>
      </section>
      <section id="capabilities" className="section container"><div className="section-heading"><div><div className="eyebrow">02 / HOW WE BUILD</div><h2>Technology is the tool.<br /><span>People are the point.</span></h2></div><p>Every product we make stands on the same three foundations.</p></div><div className="services-grid">{foundations.map(({ icon: Icon, title, text, tags }, i) => <article className="service" key={title}><div className="service-top"><div className="service-icon"><Icon size={25} strokeWidth={1.5} /></div><span>0{i + 1}</span></div><h3>{title}</h3><p>{text}</p><ul>{tags.map(tag => <li key={tag}><Check size={13} />{tag}</li>)}</ul></article>)}</div></section>
      <section id="about" className="section container about-section"><div className="about-copy"><div className="eyebrow">03 / THE PEOPLE BEHIND THE PRODUCTS</div><h2>A small studio.<br /><span>A personal commitment.</span></h2><p>ATM stands for Apps That Matter. That’s how we approach every product: make technology useful, keep it understandable, and build around the people who use it.</p><p>Led by Rishu Shrivastava, Apps That Matter brings together AI, data engineering, and software craft to turn real problems into products people can rely on.</p><a className="text-link" href="https://www.linkedin.com/in/rishushrivastava/" target="_blank" rel="noreferrer">Meet the founder <ArrowUpRight size={17} /></a></div><div className="approach-panel"><div className="eyebrow">HOW A PRODUCT TAKES SHAPE</div>{[['01', 'Start with a real problem.', 'Every product begins with work that is slower or harder than it should be.'], ['02', 'Build with purpose.', 'Clear choices, honest trade-offs, and early feedback from the people who will use it.'], ['03', 'Keep improving.', 'We ship, listen, and refine, so each release is more useful than the last.']].map(([n, title, text]) => <div className="approach-step" key={n}><span>{n}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></section>
      <section id="contact" className="container contact-wrap"><div className="contact-section"><div><div className="eyebrow"><span className="status-dot" /> LET’S MAKE SOMETHING MATTER</div><h2>Questions, ideas,<br />or feedback? Say <span>hello.</span></h2><p>Ask about a product, share feedback,<br />or tell us about a problem worth solving.</p></div><div className="contact-action"><a className="button contact-booking" href={bookingUrl} aria-haspopup="dialog" onClick={openBooking}>Book a 30-minute call <CalendarDays size={18} /></a><div className="contact-divider"><span>or send us an email</span></div><fieldset><legend>I’D LIKE TO TALK ABOUT</legend><div className="interest-options">{['Our products', 'Feedback', 'Something else'].map(item => <button key={item} aria-pressed={interest === item} onClick={() => setInterest(item)}>{item}</button>)}</div></fieldset><a className="button" href={mailto}>Start a conversation <ArrowUpRight size={18} /></a><a className="email-link" href={`mailto:${email}`}><Mail size={15} />{email}</a></div></div></section>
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
  return <SitePage page={page} />;
}

export default function App({ path }: { path: string }) {
  return <SubscriptionProvider><RoutedPage path={path} /></SubscriptionProvider>;
}
