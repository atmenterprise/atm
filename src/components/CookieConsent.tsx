import { useEffect } from 'react';
import { analyticsConfigured, loadAnalytics, readConsent, saveConsent } from '../analytics';
import { privacyUrl } from '../legalUrls';
import { Button } from './ui/button';

// Shows the analytics consent banner. `open` is controlled by the footer so
// "Cookie settings" can bring it back. Renders nothing during prerendering.
export default function CookieConsent({ open, setOpen }: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  useEffect(() => {
    if (!analyticsConfigured) return;
    const consent = readConsent();
    if (consent === 'granted') loadAnalytics();
    else if (consent === null) setOpen(true);
  }, [setOpen]);

  if (!analyticsConfigured || !open) return null;

  const choose = (consent: 'granted' | 'denied') => {
    saveConsent(consent);
    setOpen(false);
  };

  return (
    <section className="fixed inset-x-3 bottom-3 z-[60] mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl bg-white/90 p-5 font-sans text-ink shadow-pop backdrop-blur-xl sm:flex-row sm:items-center sm:gap-6" role="region" aria-label="Analytics cookies">
      <p className="m-0 flex-1 text-[13px] leading-relaxed text-muted">
        We’d like to use Google Analytics cookies to understand how visitors use this site, so we can improve it.
        They’re only set if you accept. You can change your choice any time from “Cookie settings” in the footer.{' '}
        <a className="text-action underline-offset-2 hover:underline" href={privacyUrl}>Read the privacy notice</a>.
      </p>
      <div className="flex shrink-0 gap-2">
        <Button type="button" variant="secondary" size="sm" className="flex-1 sm:flex-none" onClick={() => choose('denied')}>Decline</Button>
        <Button type="button" size="sm" className="flex-1 sm:flex-none" onClick={() => choose('granted')}>Accept</Button>
      </div>
    </section>
  );
}
