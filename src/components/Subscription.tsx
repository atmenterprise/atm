import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { publicationUrl, SubstackLogo } from './Substack';
import { products } from '../products';
import { privacyUrl } from '../legalUrls';

const OpenSubscription = createContext<() => void>(() => {});
const seenKey = 'atm-subscription-prompt-seen';
const subscribedKey = 'atm-product-updates-subscribed';
const endpoint = 'https://formspree.io/f/mvkrprkl';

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
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  function open() {
    if (dialog.current?.open) return;
    dialog.current?.showModal();
    try { sessionStorage.setItem(seenKey, '1'); } catch { /* Storage is optional. */ }
  }

  useEffect(() => {
    let subscribed = false;
    try { subscribed = !!localStorage.getItem(subscribedKey); } catch { /* Storage is optional. */ }
    if (subscribed) setStatus('success');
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

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const body = new FormData(event.currentTarget);
    setStatus('sending');
    try {
      const response = await fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body });
      if (!response.ok) throw new Error('Subscription failed');
      setStatus('success');
      try { localStorage.setItem(subscribedKey, '1'); } catch { /* Storage is optional. */ }
    } catch { setStatus('error'); }
  }

  return <OpenSubscription.Provider value={open}>
    {children}
    <dialog ref={dialog} id="atm-subscribe" className="atm-subscription" aria-labelledby="atm-subscribe-title">
      <button className="subscription-close" type="button" onClick={() => dialog.current?.close()} aria-label="Close subscription form"><X size={20}/></button>
      <h2 id="atm-subscribe-title">Subscribe to Apps That Matter</h2>
      {status === 'success' ? <p role="status">You’re subscribed. Look out for product updates from Apps That Matter in your inbox.</p> : <>
        <p>Get email updates when we launch a product or release new features.</p>
        <form action={endpoint} method="post" onSubmit={submit}>
          <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
          <label>Name (optional)<input name="name" autoComplete="name" /></label>
          <label>Product interested in<select name="product interested in" defaultValue="All products">
            <option>All products</option>
            {products.map(product => <option key={product.id}>{product.name}</option>)}
          </select></label>
          <small>By subscribing, you agree to receive Apps That Matter product emails. You can unsubscribe at any time. <a href={privacyUrl}>Privacy notice</a></small>
          {status === 'error' && <p role="alert">We couldn’t save your subscription. Please try again.</p>}
          <button className="button" disabled={status === 'sending'}>{status === 'sending' ? 'Subscribing…' : 'Subscribe to product updates'}</button>
        </form>
      </>}
      <a className="text-link subscription-newsletter" href={`${publicationUrl}/subscribe`}>
        <SubstackLogo /> Subscribe to the Substack newsletter
      </a>
    </dialog>
  </OpenSubscription.Provider>;
}
