import { createContext, useContext, useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { publicationUrl, SubstackLogo } from './Substack';
import { privacyUrl } from '../legalUrls';

const OpenSubscription = createContext<() => void>(() => {});
const seenKey = 'atm-subscription-prompt-seen';
const subscribedKey = 'atm-product-updates-subscribed';

export function SubscribeLink({ onSelect }: { onSelect?: () => void }) {
  const open = useContext(OpenSubscription);
  return <a href="#atm-subscribe" aria-haspopup="dialog" aria-label="Subscribe to Apps That Matter" onClick={event => {
    event.preventDefault();
    open();
    onSelect?.();
  }}>Subscribe</a>;
}

export function SubscriptionProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);

  function open() {
    if (dialog.current?.open) return;
    dialog.current?.showModal();
    try { sessionStorage.setItem(seenKey, '1'); } catch { /* Storage is optional. */ }
  }

  useEffect(() => {
    let subscribed = false;
    try { subscribed = !!localStorage.getItem(subscribedKey); } catch { /* Storage is optional. */ }
    if (window.location.hash === '#atm-subscribe') { open(); return; }
    if (subscribed) return;
    try { if (sessionStorage.getItem(seenKey)) return; } catch { /* Storage is optional. */ }
    const timer = window.setInterval(() => {
      if (document.hidden || document.querySelector('dialog[open], [role="dialog"], input:focus, textarea:focus, select:focus')) return;
      window.clearInterval(timer);
      try { if (sessionStorage.getItem(seenKey)) return; } catch { /* Storage is optional. */ }
      open();
    }, 12000);
    return () => window.clearInterval(timer);
  }, []);

  return <OpenSubscription.Provider value={open}>
    {children}
    <dialog ref={dialog} id="atm-subscribe" className="atm-subscription" aria-labelledby="atm-subscribe-title">
      <button className="subscription-close" type="button" onClick={() => dialog.current?.close()} aria-label="Close subscription form"><X size={20}/></button>
      <h2 id="atm-subscribe-title">Subscribe to Apps That Matter</h2>
      <p>Get product news and release notes by email. When you subscribe, Substack automatically adds your email address to the Apps That Matter subscriber list. You can unsubscribe from any newsletter email.</p>
      <a className="button" href={`${publicationUrl}/subscribe`}><SubstackLogo /> Continue to Substack</a>
      <p><small><a href={privacyUrl}>Privacy notice</a></small></p>
    </dialog>
  </OpenSubscription.Provider>;
}
