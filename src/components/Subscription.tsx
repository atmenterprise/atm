import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Mail } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogTitle } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { publicationUrl, SubstackLogo } from './Substack';
import { products } from '../products';
import { privacyUrl } from '../legalUrls';

const OpenSubscription = createContext<() => void>(() => {});
const seenKey = 'atm-subscription-prompt-seen';
const subscribedKey = 'atm-product-updates-subscribed';
const endpoint = 'https://formspree.io/f/mvkrprkl';

export function SubscribeLink({ onSelect, className }: { onSelect?: () => void; className?: string }) {
  const open = useContext(OpenSubscription);
  return <a className={className} href="#atm-subscribe" aria-haspopup="dialog" aria-label="Subscribe to Apps That Matter" onClick={event => {
    event.preventDefault();
    open();
    onSelect?.();
  }}>Subscribe</a>;
}

export function SubscriptionProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const openRef = useRef(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  function setOpen(next: boolean) {
    openRef.current = next;
    setIsOpen(next);
  }

  function open() {
    if (openRef.current) return;
    setOpen(true);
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
      if (document.hidden || document.querySelector('dialog[open], [role="dialog"], [role="menu"], input:focus, textarea:focus, select:focus')) return;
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

  const field = 'grid gap-1.5 text-[13px] font-medium text-ink';
  const input = 'h-12 w-full rounded-xl border border-line bg-white px-4 text-[15px] font-normal text-ink outline-none transition-colors hover:border-faint focus:border-action focus:ring-4 focus:ring-action/15';

  return <OpenSubscription.Provider value={open}>
    {children}
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogContent id="atm-subscribe" closeLabel="Close subscription form" className="max-w-[440px] overflow-y-auto p-8 sm:p-10" aria-describedby={undefined}>
        <span className="mb-5 grid size-12 place-items-center rounded-2xl bg-[#fff6cc] text-brand-ink" aria-hidden="true"><Mail size={22} /></span>
        <DialogTitle className="pr-8 text-[26px]">Subscribe to Apps That Matter</DialogTitle>
        {status === 'success' ? <p role="status" className="m-0 mt-3 text-[15px] leading-relaxed text-muted">You’re subscribed. Look out for product updates from Apps That Matter in your inbox.</p> : <>
          <p className="m-0 mt-2 text-[15px] leading-relaxed text-muted">Get email updates when we launch a product or release new features.</p>
          <form action={endpoint} method="post" onSubmit={submit} className="mt-6 grid gap-4">
            <label className={field}>Email address<input className={input} name="email" type="email" autoComplete="email" required /></label>
            <label className={field}>Name (optional)<input className={input} name="name" autoComplete="name" /></label>
            <div className={field}>
              <span id="subscribe-product-label">Product interested in</span>
              <Select name="product interested in" defaultValue="All products">
                <SelectTrigger aria-labelledby="subscribe-product-label"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="All products">All products</SelectItem>
                  {products.map(product => <SelectItem key={product.id} value={product.name}>{product.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <small className="text-xs leading-relaxed text-faint">By subscribing, you agree to receive Apps That Matter product emails. You can unsubscribe at any time. <a className="text-action hover:underline" href={privacyUrl}>Privacy notice</a></small>
            {status === 'error' && <p role="alert" className="m-0 text-sm text-[#d70015]">We couldn’t save your subscription. Please try again.</p>}
            <Button size="lg" className="w-full" disabled={status === 'sending'}>{status === 'sending' ? 'Subscribing…' : 'Subscribe to product updates'}</Button>
          </form>
        </>}
        <a className="mt-5 inline-flex items-center justify-center gap-2 self-center text-sm text-action hover:underline underline-offset-4 [&_svg]:size-4" href={`${publicationUrl}/subscribe`}>
          <SubstackLogo /> Subscribe to the Substack newsletter
        </a>
      </DialogContent>
    </Dialog>
  </OpenSubscription.Provider>;
}
