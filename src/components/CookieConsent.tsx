import { useEffect } from 'react';
import { analyticsConfigured, loadAnalytics, readConsent, saveConsent } from '../analytics';
import { privacyUrl } from '../legalUrls';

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
    <section className="cookie-consent" role="region" aria-label="Analytics cookies">
      <p>
        We’d like to use Google Analytics cookies to understand how visitors use this site, so we can improve it.
        They’re only set if you accept. You can change your choice any time from “Cookie settings” in the footer.{' '}
        <a className="cookie-consent-link" href={privacyUrl}>Read the privacy notice</a>.
      </p>
      <div className="cookie-consent-actions">
        <button type="button" className="button cookie-consent-secondary" onClick={() => choose('denied')}>Decline</button>
        <button type="button" className="button" onClick={() => choose('granted')}>Accept</button>
      </div>
    </section>
  );
}
