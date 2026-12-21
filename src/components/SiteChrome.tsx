import { publicationUrl, SubstackLogo } from './Substack';
import { DiscordLogo, discordUrl } from './Discord';
import wordpressIcon from '../assets/wordpress.svg';
import devIcon from '../assets/dev.svg';
import CoffeeLink from './CoffeeLink';
import { SubscribeLink } from './Subscription';
import { useState, type ReactNode } from 'react';
import { ArrowUp, ArrowUpRight, CalendarDays, Github, Linkedin, Menu, X } from 'lucide-react';
import BookingDialog, { bookingUrl } from './BookingDialog';
import CookieConsent from './CookieConsent';
import { analyticsConfigured } from '../analytics';
import LegalDialog from './LegalDialog';
import { disclaimerUrl, privacyUrl } from '../legalUrls';
import { supportSiteUrl } from '../contact';
import Logo from './Logo';
import ProductsMenu from './ProductsMenu';
import ProductIcon from './ProductIcon';
import { blogUrl, products, productsUrl, releasesUrl } from '../products';
import SiteSearch from './SiteSearch';
import { Button } from './ui/button';
import { Dialog, DialogClose, DialogContent, DialogTitle } from './ui/dialog';
import { Tooltip } from './ui/tooltip';
import { cn } from '../lib/utils';

export const wordpressUrl = 'https://tech-spaghetti.com/';

const links = [
  ['#/products', 'Products'],
  ['#capabilities', 'How we build'],
  ['#about', 'About us'],
  ['#community', 'Community'],
  [supportSiteUrl, 'Support'],
  [blogUrl, 'Blog'],
] as const;

const linkHref = (homePath: string, href: string) => href.startsWith('#') ? homePath + href : href;
const isCurrent = (href: string, active: string) => {
  if (href === blogUrl) return active === 'blog' ? 'page' as const : undefined;
  return href === `#${active}` ? 'location' as const : undefined;
};

const navLink = 'whitespace-nowrap rounded-full px-2 py-1.5 xl:px-3 text-[13px] text-ink/75 transition-colors hover:text-ink aria-[current]:text-ink aria-[current]:font-medium';

export function SiteHeader({ homePath = '', active = '', onBook }: {
  homePath?: string;
  active?: string;
  onBook?: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const book = () => {
    setMenuOpen(false);
    if (onBook) onBook();
    else setBookingOpen(true);
  };

  return <>
    <header className="sticky top-0 z-50 border-b border-black/[.07] bg-white/80 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between gap-4 px-5 md:px-6">
        <a href={`${homePath}#hero`} aria-label="Apps That Matter home" className="rounded-md" onClick={() => setMenuOpen(false)}>
          <Logo variant="inline" size="sm" className="h-9" />
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {links.map(([href, label]) => href === '#/products' ? (
            <ProductsMenu key={href} homePath={homePath} className={navLink} />
          ) : (
            <a key={href} href={linkHref(homePath, href)} aria-current={isCurrent(href, active)} className={navLink}>{label}</a>
          ))}
          <CoffeeLink className={navLink} />
        </nav>
        <div className="flex items-center gap-1.5">
          <SiteSearch onOpen={() => setMenuOpen(false)} />
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href={bookingUrl} aria-haspopup="dialog" onClick={event => { event.preventDefault(); book(); }}>
              Book a call <CalendarDays aria-hidden="true" />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label="Open navigation"
          ><Menu aria-hidden="true" /></Button>
        </div>
      </div>
    </header>
    <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
      <DialogContent
        id="mobile-nav"
        hideClose
        aria-describedby={undefined}
        overlayClassName="bg-white/60"
        className="left-0 top-0 h-dvh max-h-none w-full max-w-none translate-x-0 translate-y-0 rounded-none bg-white backdrop-blur-xl data-[state=open]:animate-sheet-in"
      >
        <DialogTitle className="sr-only">Mobile navigation</DialogTitle>
        <div className="flex h-14 shrink-0 items-center justify-between px-5">
          <a href={`${homePath}#hero`} aria-label="Apps That Matter home" onClick={() => setMenuOpen(false)}><Logo variant="inline" size="sm" className="h-9" /></a>
          <DialogClose asChild>
            <Button variant="ghost" size="icon" aria-label="Close navigation"><X aria-hidden="true" /></Button>
          </DialogClose>
        </div>
        <nav aria-label="Mobile navigation" className="flex flex-1 flex-col overflow-y-auto px-8 pb-10 pt-4">
          <p className="m-0 text-xs font-medium text-faint">Products</p>
          <ul className="m-0 mt-3 grid list-none gap-1 p-0">
            {products.map(product => (
              <li key={product.id}>
                <a href={product.url} onClick={() => setMenuOpen(false)} className="flex items-center gap-3 py-2 font-display text-[26px] font-semibold tracking-[-.02em]">
                  <ProductIcon product={product} className="size-8 rounded-lg" />{product.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="my-6 h-px bg-hairline" />
          {links.filter(([href]) => href !== '#/products').map(([href, label]) => (
            <a key={href} href={linkHref(homePath, href)} aria-current={isCurrent(href, active)} onClick={() => setMenuOpen(false)} className="flex items-center justify-between py-2 font-display text-[26px] font-semibold tracking-[-.02em]">
              {label}<ArrowUpRight size={20} className="text-faint" aria-hidden="true" />
            </a>
          ))}
          <CoffeeLink onClick={() => setMenuOpen(false)} className="py-2 font-display text-[26px] font-semibold tracking-[-.02em]" />
          <Button asChild size="lg" className="mt-auto w-full">
            <a href={bookingUrl} aria-haspopup="dialog" onClick={event => { event.preventDefault(); book(); }}>Book a call <CalendarDays aria-hidden="true" /></a>
          </Button>
        </nav>
      </DialogContent>
    </Dialog>
    {bookingOpen && <BookingDialog onClose={() => setBookingOpen(false)} />}
  </>;
}

function SocialLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return <Tooltip content={label}>
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="grid size-10 place-items-center rounded-full bg-white text-ink/75 shadow-[inset_0_0_0_1px_var(--color-hairline)] transition-colors hover:text-ink hover:shadow-[inset_0_0_0_1px_var(--color-line)] [&_svg]:size-[18px]"
    >{children}</a>
  </Tooltip>;
}

const footerHeading = 'm-0 mb-3 font-sans text-xs font-semibold leading-5 tracking-normal text-ink';
const footerLink = 'w-fit cursor-pointer border-0 bg-transparent p-0 py-1 text-left font-sans text-xs leading-5 text-muted transition-colors hover:text-ink hover:underline underline-offset-2';

export function SiteFooter({ homePath = '' }: { homePath?: string }) {
  const [supportOpen, setSupportOpen] = useState(false);
  const [consentOpen, setConsentOpen] = useState(false);

  return <>
    <footer className="border-t border-hairline bg-surface font-sans text-xs text-muted">
      <div className="mx-auto max-w-[1120px] px-5 pb-8 pt-14 md:px-6">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
          <div>
            <a href={`${homePath}#hero`} aria-label="Apps That Matter home" className="inline-flex rounded-md"><Logo variant="inline" size="sm" className="h-9" /></a>
            <p className="m-0 mb-5 mt-3 text-[13px] leading-relaxed text-muted">Thoughtful technology.<br />For the things that matter.</p>
            <nav className="flex flex-wrap gap-2.5" aria-label="Follow Apps That Matter">
              <SocialLink href="https://github.com/atmenterprise" label="Apps That Matter on GitHub"><Github /></SocialLink>
              <SocialLink href="https://www.linkedin.com/in/rishushrivastava/" label="Connect on LinkedIn"><Linkedin /></SocialLink>
              <SocialLink href={discordUrl} label="Join the community on Discord"><DiscordLogo /></SocialLink>
              <SocialLink href={publicationUrl} label="Apps That Matter on Substack"><SubstackLogo /></SocialLink>
            </nav>
          </div>
          <nav className="flex flex-col" aria-labelledby="footer-explore">
            <h2 className={footerHeading} id="footer-explore">Explore</h2>
            <a className={footerLink} href={productsUrl}>Products</a>
            <a className={footerLink} href={blogUrl}>Blog</a>
            <a className={footerLink} href={releasesUrl}>Release notes</a>
            <a className={footerLink} href={supportSiteUrl}>Support</a>
          </nav>
          <nav className="flex flex-col" aria-labelledby="footer-community">
            <h2 className={footerHeading} id="footer-community">Community</h2>
            <a className={footerLink} href={discordUrl} target="_blank" rel="noreferrer">Join us on Discord</a>
            <a className={footerLink} href={linkHref(homePath, '#community')}>Meet the community</a>
            <SubscribeLink className={footerLink} />
            <CoffeeLink className={footerLink} />
          </nav>
          <section aria-labelledby="footer-blog-title">
            <h2 className={footerHeading} id="footer-blog-title">ATM on Substack</h2>
            <p className="m-0 max-w-[30ch] text-xs leading-5 text-muted">Product news and release notes from Apps That Matter.</p>
            <a className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-action hover:underline underline-offset-2 [&_svg]:size-3.5" href={publicationUrl}><SubstackLogo /> Read on Substack</a>
            <p className="m-0 mt-5 text-xs leading-5 text-faint">Also writing on</p>
            <ul className="m-0 mt-1 flex list-none flex-wrap gap-x-4 gap-y-1 p-0">
              <li><a className={cn(footerLink, 'inline-flex items-center gap-1.5')} href={wordpressUrl} target="_blank" rel="noreferrer"><img src={wordpressIcon} width="12" height="12" alt="" className="opacity-60" /> Tech Spaghetti</a></li>
              <li><a className={cn(footerLink, 'inline-flex items-center gap-1.5')} href="https://dev.to/rishuatgithub" target="_blank" rel="noreferrer"><img src={devIcon} width="12" height="12" alt="" className="opacity-60" /> DEV</a></li>
            </ul>
          </section>
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line/70 pt-5">
          <small className="mr-auto text-xs text-faint">© {new Date().getFullYear()} Apps That Matter. All rights reserved.</small>
          <nav className="flex flex-wrap items-center gap-x-5" aria-label="Website information">
            <a className={footerLink} href={privacyUrl}>Privacy</a>
            <a className={footerLink} href={disclaimerUrl}>Disclaimer</a>
            <button type="button" className={footerLink} aria-haspopup="dialog" onClick={() => setSupportOpen(true)}>Support policy</button>
            {analyticsConfigured && <button type="button" className={footerLink} onClick={() => setConsentOpen(true)}>Cookie settings</button>}
          </nav>
          <a className={cn(footerLink, 'inline-flex items-center gap-1.5')} href="#main" onClick={event => {
            event.preventDefault();
            window.scrollTo({ top: 0 });
          }}>Back to top <ArrowUp size={13} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
    <CookieConsent open={consentOpen} setOpen={setConsentOpen} />
    <LegalDialog open={supportOpen} onOpenChange={setSupportOpen} />
  </>;
}
