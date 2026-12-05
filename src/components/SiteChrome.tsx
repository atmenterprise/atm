import { publicationUrl, SubstackLogo } from './Substack';
import wordpressIcon from '../assets/wordpress.svg';
import devIcon from '../assets/dev.svg';
import CoffeeLink from './CoffeeLink';
import { SubscribeLink } from './Subscription';
import { useState } from 'react';
import { ArrowUp, ArrowUpRight, CalendarDays, Github, Linkedin, Menu, Twitter, X } from 'lucide-react';
import BookingDialog, { bookingUrl } from './BookingDialog';
import CookieConsent from './CookieConsent';
import { analyticsConfigured } from '../analytics';
import LegalDialog from './LegalDialog';
import { disclaimerUrl, privacyUrl } from '../legalUrls';
import Logo from './Logo';
import ProductsMenu from './ProductsMenu';
import { productsUrl, workUrl } from '../products';
import SiteSearch from './SiteSearch';

const wordpressUrl = 'https://tech-spaghetti.com/';

const links = [
  ['#/products', 'Products'],
  ['#capabilities', 'How we build'],
  ['#about', 'About us'],
  [workUrl, 'Client work'],
] as const;

const linkHref = (homePath: string, href: string) => href.startsWith('#') ? homePath + href : href;
const isCurrent = (href: string, active: string) => href === workUrl
  ? (active === 'work' ? 'page' : undefined)
  : (href === `#${active}` ? 'location' : undefined);

export function SiteHeader({ homePath = '', active = '', onBook }: {
  homePath?: string;
  active?: string;
  onBook?: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  return <>
    <header className="site-header">
      <div className="container nav-inner">
        <a href={`${homePath}#hero`} aria-label="Apps That Matter home" onClick={() => setMenuOpen(false)}>
          <Logo variant="inline" size="md" />
        </a>
        <nav aria-label="Main navigation" className="main-nav">
          {links.map(([href, label]) => href === '#/products' ? (
            <ProductsMenu key={href} homePath={homePath} />
          ) : (
            <a
              key={href}
              href={linkHref(homePath, href)}
              aria-current={isCurrent(href, active)}
            >{label}</a>
          ))}
          <CoffeeLink />
        </nav>
        <div className="site-nav-actions">
        <SiteSearch onOpen={() => setMenuOpen(false)} />
        <a href={bookingUrl} className="button nav-cta" aria-haspopup="dialog" onClick={event => {
          event.preventDefault();
          setMenuOpen(false);
          if (onBook) onBook();
          else setBookingOpen(true);
        }}>Book a call <CalendarDays size={16} /></a>
        </div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-nav" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
      {menuOpen && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
          {links.map(([href, label]) => href === '#/products' ? (
            <ProductsMenu key={href} homePath={homePath} onSelect={() => setMenuOpen(false)} />
          ) : (
            <a key={href} href={linkHref(homePath, href)} aria-current={isCurrent(href, active)} onClick={() => setMenuOpen(false)}>
              {label}<ArrowUpRight size={16} />
            </a>
          ))}
          <CoffeeLink onClick={() => setMenuOpen(false)} />
        </nav>
      )}
    </header>
    {bookingOpen && <BookingDialog onClose={() => setBookingOpen(false)} />}
  </>;
}

export function SiteFooter({ homePath = '' }: { homePath?: string }) {
  const [supportOpen, setSupportOpen] = useState(false);
  const [consentOpen, setConsentOpen] = useState(false);

  return <>
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href={`${homePath}#hero`} aria-label="Apps That Matter home"><Logo variant="inline" size="md" /></a>
            <p>Thoughtful technology.<br />For the things that matter.</p>
            <nav className="footer-social" aria-label="Social media">
              <a href="https://github.com/atmenterprise" target="_blank" rel="noreferrer" aria-label="Apps That Matter on GitHub"><Github size={18} /></a>
              <a href="https://www.linkedin.com/in/rishushrivastava/" target="_blank" rel="noreferrer" aria-label="Connect on LinkedIn"><Linkedin size={18} /></a>
              <a href="https://x.com/appsthatmater" target="_blank" rel="noreferrer" aria-label="Apps That Matter on X"><Twitter size={18} /></a>
              <a href={wordpressUrl} target="_blank" rel="noreferrer" aria-label="Tech Spaghetti on WordPress"><img src={wordpressIcon} width="18" height="18" alt="" /></a>
              <a href="https://dev.to/rishuatgithub" target="_blank" rel="noreferrer" aria-label="@rishuatgithub on DEV"><img src={devIcon} width="18" height="18" alt="" /></a>
              <a href={publicationUrl} target="_blank" rel="noreferrer" aria-label="Apps That Matter on Substack"><SubstackLogo /></a>
            </nav>
          </div>
          <nav className="footer-group" aria-labelledby="footer-explore">
            <h2 className="eyebrow" id="footer-explore">Explore</h2>
            <a href={productsUrl}>Products</a>
            <a href={workUrl}>Client work</a>
            <button type="button" aria-haspopup="dialog" onClick={() => setSupportOpen(true)}>Support</button>
          </nav>
          <nav className="footer-group" aria-labelledby="footer-connect">
            <h2 className="eyebrow" id="footer-connect">Stay connected</h2>
            <SubscribeLink />
            <CoffeeLink className="button footer-coffee" />
          </nav>
          <section className="footer-group footer-blog" aria-labelledby="footer-blog-title">
            <h2 className="eyebrow" id="footer-blog-title">ATM on Substack</h2>
            <p>Product news and release notes from Apps That Matter.</p>
            <a className="text-link" href={publicationUrl}><SubstackLogo /> Read on Substack</a>
            <small>Also writing for <a href={wordpressUrl}>Tech Spaghetti</a>.</small>
          </section>
        </div>
        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} Apps That Matter. All rights reserved.</small>
          <nav className="footer-legal" aria-label="Website information">
            <a href={privacyUrl}>Privacy</a>
            <a href={disclaimerUrl}>Disclaimer</a>
            {analyticsConfigured && <button type="button" onClick={() => setConsentOpen(true)}>Cookie settings</button>}
          </nav>
          <a className="footer-back" href="#main" onClick={event => {
            event.preventDefault();
            window.scrollTo({ top: 0 });
          }}>Back to top <ArrowUp size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
    <CookieConsent open={consentOpen} setOpen={setConsentOpen} />
    {supportOpen && <LegalDialog onClose={() => setSupportOpen(false)} />}
  </>;
}
