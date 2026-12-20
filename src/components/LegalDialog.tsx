import type { ReactNode } from 'react';
import { LifeBuoy } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from './ui/dialog';

import { supportEmail, supportSiteUrl } from '../contact';

const inlineLink = 'text-action underline-offset-2 hover:underline';
const external = (href: string, label: string) => <a className={inlineLink} href={href} target="_blank" rel="noopener noreferrer">{label}</a>;

const notice = {
  title: 'Support policy',
  summary: 'Where to get help with Apps That Matter, our products, and our open-source projects.',
  reviewed: '20 December 2026',
  sections: [
    ['Support site', <>Our support site, {external(supportSiteUrl, 'support.appsthatmatter.uk')}, is the main place to get help with our products. Ask ATM Assist, our assistant, which answers from our product documentation, or raise a support request and follow the conversation with our team. You need an account to raise a request.</>],
    ['General enquiries', <>For questions about partnerships, or anything not specific to a product, email <a className={inlineLink} href={`mailto:${supportEmail}?subject=${encodeURIComponent('Support request')}`}>{supportEmail}</a>.</>],
    ['Product bugs and feature requests', <>OpenMarkdown, Koonj, LangBraid and storage connectors are open source, and their public GitHub issue trackers are the best place to report a bug or suggest an improvement: {external('https://github.com/atmenterprise/openMarkdown/issues', 'OpenMarkdown issues')}, {external('https://github.com/atmenterprise/koonj/issues', 'Koonj issues')}, {external('https://github.com/atmenterprise/langbraid/issues', 'LangBraid issues')} and {external('https://github.com/atmenterprise/storage-connectors/issues', 'storage connector issues')}. Before opening a new issue, please search existing ones and add to a matching report rather than creating a duplicate.</>],
    ['Writing a helpful report', 'Include the product version, your browser and operating system, the steps to reproduce the problem, what you expected, and what happened instead. Screenshots, logs, or a small sample file make issues much easier to investigate. Please keep each issue to a single topic and follow the project’s contributing guidelines and code of conduct.'],
    ['Keep sensitive information private', <>GitHub issues are public. Do not include passwords, API keys, personal data, or confidential files. If you believe you have found a security vulnerability, please do not open a public issue; report it privately to <a className={inlineLink} href={`mailto:${supportEmail}?subject=${encodeURIComponent('Security report')}`}>{supportEmail}</a> so it can be addressed before details are disclosed.</>],
    ['Response times and scope', 'Our open-source projects are maintained by a small team, and support is provided on a best-effort basis without a guaranteed response time or service level. When many requests arrive at once, replies may be delayed. Issues are prioritised by impact and project direction, so not every report, question, or feature request can be addressed or resolved. Pull requests and community help on existing issues are always welcome.'],
    ['Client and contracted work', 'If you have a written agreement with Apps That Matter, the support terms in that agreement apply and take precedence over this page. Please contact us by email and mention your project name.'],
  ] satisfies [string, ReactNode][],
};

export default function LegalDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel={`Close ${notice.title.toLowerCase()}`} className="max-w-2xl font-sans">
        <div className="shrink-0 border-b border-hairline px-6 pb-5 pt-6 pr-16 sm:px-10 sm:pt-9">
          <p className="m-0 mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[.08em] text-faint"><LifeBuoy size={14} aria-hidden="true" /> Apps That Matter / INFORMATION</p>
          <DialogTitle className="text-[34px]">{notice.title}</DialogTitle>
          <DialogDescription className="mt-2">{notice.summary}</DialogDescription>
          <p className="m-0 mt-2 text-xs text-faint">Last reviewed: {notice.reviewed}</p>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-2 sm:px-10">
          {notice.sections.map(([title, text]) => (
            <section key={title} className="border-b border-hairline py-5 last:border-0">
              <h3 className="m-0 mb-1.5 text-[17px] font-semibold tracking-[-.01em] text-ink">{title}</h3>
              <p className="m-0 text-[15px] leading-relaxed text-muted">{text}</p>
            </section>
          ))}
          <section className="my-5 rounded-2xl bg-surface p-5">
            <h3 className="m-0 mb-1 text-[17px] font-semibold tracking-[-.01em] text-ink">Still need help?</h3>
            <p className="m-0 text-[15px] text-muted">Visit {external(supportSiteUrl, 'support.appsthatmatter.uk')} or email <a className={inlineLink} href={`mailto:${supportEmail}?subject=${encodeURIComponent('Support request')}`}>{supportEmail}</a>.</p>
          </section>
        </div>
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-hairline px-6 py-4 sm:px-10">
          <span className="text-[11px] font-semibold tracking-[.08em] text-faint">APPS THAT MATTER. CLARITY THAT COUNTS.</span>
          <DialogClose asChild><Button size="sm">Close {notice.title.toLowerCase()}</Button></DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
