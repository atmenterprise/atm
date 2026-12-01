import { useEffect, useRef, type ReactNode } from 'react';
import { LifeBuoy, X } from 'lucide-react';

const supportEmail = 'atmenterprise23@gmail.com';
const external = (href: string, label: string) => <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>;

const notice = {
  title: 'Support',
  summary: 'Where to get help with Apps That Matter, our products, and our open-source projects.',
  reviewed: '28 November 2026',
  sections: [
    ['General enquiries', <>For questions about our services, client projects, partnerships, or anything not specific to a product, email <a href={`mailto:${supportEmail}?subject=${encodeURIComponent('Support request')}`}>{supportEmail}</a>. Email is our main support channel.</>],
    ['Product bugs and feature requests', <>OpenMarkdown and Koonj are open source, and their public GitHub issue trackers are the best place to report a bug or suggest an improvement: {external('https://github.com/atmenterprise/openMarkdown/issues', 'OpenMarkdown issues')} and {external('https://github.com/atmenterprise/koonj/issues', 'Koonj issues')}. Before opening a new issue, please search existing ones and add to a matching report rather than creating a duplicate.</>],
    ['Writing a helpful report', 'Include the product version, your browser and operating system, the steps to reproduce the problem, what you expected, and what happened instead. Screenshots, logs, or a small sample file make issues much easier to investigate. Please keep each issue to a single topic and follow the project’s contributing guidelines and code of conduct.'],
    ['Keep sensitive information private', <>GitHub issues are public. Do not include passwords, API keys, personal data, or confidential files. If you believe you have found a security vulnerability, please do not open a public issue; report it privately to <a href={`mailto:${supportEmail}?subject=${encodeURIComponent('Security report')}`}>{supportEmail}</a> so it can be addressed before details are disclosed.</>],
    ['Response times and scope', 'Our open-source projects are maintained by a small team, and support is provided on a best-effort basis without a guaranteed response time or service level. When many requests arrive at once, replies may be delayed. Issues are prioritised by impact and project direction, so not every report, question, or feature request can be addressed or resolved. Pull requests and community help on existing issues are always welcome.'],
    ['Client and contracted work', 'If you have a written agreement with Apps That Matter, the support terms in that agreement apply and take precedence over this page. Please contact us by email and mention your project name.'],
  ] satisfies [string, ReactNode][],
};

export default function LegalDialog({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="legal-dialog"
      aria-labelledby="legal-title"
      aria-describedby="legal-summary"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
      }}
    >
      <div className="legal-header">
        <div className="eyebrow"><LifeBuoy size={16} /> Apps That Matter / INFORMATION</div>
        <button type="button" className="legal-close" onClick={onClose} aria-label={`Close ${notice.title.toLowerCase()}`} autoFocus><X size={21} /></button>
      </div>
      <div className="legal-content">
        <h2 id="legal-title">{notice.title}</h2>
        <p id="legal-summary" className="legal-summary">{notice.summary}</p>
        <p className="legal-date">Last reviewed: {notice.reviewed}</p>
        {notice.sections.map(([title, text]) => (
          <section key={title} className="legal-section"><h3>{title}</h3><p>{text}</p></section>
        ))}
        <section className="legal-section legal-contact">
          <h3>Still need help?</h3>
          <p>Email <a href={`mailto:${supportEmail}?subject=${encodeURIComponent('Support request')}`}>{supportEmail}</a>.</p>
        </section>
      </div>
      <div className="legal-bottom"><span>APPS THAT MATTER. CLARITY THAT COUNTS.</span><button type="button" className="button" onClick={onClose}>Close {notice.title.toLowerCase()}</button></div>
    </dialog>
  );
}
