import { supportEmail as contactEmail, supportSiteUrl } from './contact';

const notices = {
  disclaimer: {
    title: 'Disclaimer',
    summary: 'This disclaimer applies to the public Apps That Matter website, its support site, and the information they provide.',
    reviewed: { date: '2026-12-20', label: '20 December 2026' },
    sections: [
      ['about-this-website', 'About this website', 'This website introduces Apps That Matter, our services, and selected projects. Its content is general information, rather than professional advice or a binding offer. A project begins with a separate written agreement covering scope, pricing, delivery, ownership, and support.'],
      ['projects-and-previews', 'Projects and previews', 'Project names describe work created by Apps That Matter. Graphics marked as interface or design concepts are illustrative previews, rather than screenshots or promises of currently available features. Product capabilities and availability may change. Customer and third-party names belong to their respective owners; mentioning a platform does not imply its endorsement.'],
      ['ai-and-business-outcomes', 'AI and business outcomes', 'AI-generated material can be inaccurate or incomplete and should be reviewed before use. Results depend on the inputs, the application, and your business context. Descriptions of our services do not guarantee particular savings, revenue, performance, or other outcomes.'],
      ['support-site', 'Support site and ATM Assist', 'The support site at support.appsthatmatter.uk is part of Apps That Matter, rather than a separate product. ATM Assist, its assistant, uses AI to answer from our product documentation. Its answers can be incomplete or wrong: check them against the documentation, and raise a ticket if they do not solve the problem. Support through the site is provided on a best-effort basis, as described in the Support policy linked at the foot of this website, unless a written agreement with us sets other terms.'],
      ['zero-cost-hosting', 'What zero-cost hosting means', 'References to zero-cost hosting describe using eligible free hosting tiers on platforms such as GitHub Pages and Vercel. They do not mean that design, development, domain registration, paid features, or ongoing support are free. Provider eligibility, usage limits, commercial-use terms, and pricing apply and can change.'],
      ['newsletter', 'Newsletter subscriptions', 'You can sign up for ATM product updates, our Substack newsletter, or both. Each has its own signup. Completing the newsletter signup on Substack adds your email address to our publication there. You can unsubscribe using the link in any newsletter email.'],
      ['availability-and-external-links', 'Availability and external links', 'We aim to keep the site useful and accurate, but information can become outdated and uninterrupted access cannot be guaranteed. External websites and services operate independently under their own terms. Check their current information before relying on them. Nothing in this notice excludes rights or responsibilities that cannot be excluded under applicable law.'],
    ],
  },
  privacy: {
    title: 'Privacy notice',
    summary: 'This notice explains how Apps That Matter handles personal information when you visit this website or its support site, or contact us.',
    reviewed: { date: '2026-12-20', label: '20 December 2026' },
    sections: [
      ['scope', 'Who this notice covers', 'Apps That Matter is responsible for the enquiries it receives through the contact details on this website and for its support site. This notice describes this public company website and the support site at support.appsthatmatter.uk, which is part of Apps That Matter rather than a separate product. Separate products, including Koonj and OpenMarkdown by Apps That Matter, may have their own privacy notices and data practices.'],
      ['browsing-and-your-choices', 'Browsing and your choices', 'This website does not include advertising trackers or account registration. The subscription pop-up offers a form for ATM product updates and a link to our newsletter signup on Substack. The Koonj subscription form is described below. It uses Google Analytics only if you agree to it, as described below. The booking pop-up contains a third-party Calendly form. The website saves your analytics choice in your browser’s local storage so it does not ask again on every visit, and, if you subscribe to Koonj updates, it saves your subscribed email address there so the Koonj download stays unlocked on that browser; it sets no other cookies of its own. Choosing a service interest stays in the page’s temporary memory and is added to an email draft only when you select “Start a conversation.” For email enquiries, your draft is not sent until you send it yourself.'],
      ['email-enquiries', 'Email enquiries', 'If you email us, we receive your email address, your message, and any name, business details, or attachments you choose to include. We use these to respond, understand your requirements, prepare proposals, and manage any resulting work. Where applicable, this supports steps towards a contract or our legitimate interest in handling business enquiries. Please avoid sending passwords, financial details, or sensitive personal information in an initial enquiry.'],
      ['support-site', 'Support site and ATM Assist', 'To raise or follow a support request at support.appsthatmatter.uk, you create an account with your email address and a password. Neon Auth handles sign-up and sign-in and emails you a code to verify your address, and the support site sets only the cookies needed to keep you signed in. We store your account, your tickets, their replies, and the files you attach in a database hosted by Neon, and the site runs on Vercel. Our support team can see every ticket; other customers cannot see yours. We email you about your account and your tickets through Gmail. ATM Assist, the site’s assistant, answers questions before a ticket exists. To write its answers, it sends the conversation (without your email address), the ticket draft, and any attachments it reads to Google’s Gemini API on a paid tier, which Google may process in other countries. We use these details only to provide support and to improve our product documentation. ATM Assist conversations, and the records the assistant keeps of them, are deleted 30 days after their last message; a ticket created from a conversation keeps a copy of it for our support team. Attachments that are never sent in a message are deleted after a day. Please do not paste passwords, API keys, or other secrets into a ticket or a conversation.'],
      ['product-updates', 'ATM product updates and Substack newsletter', 'For ATM product updates, Formspree collects your email address, selected product interest and optional name so we can send you relevant updates. You can unsubscribe by replying to an update or contacting us. The Substack newsletter has a separate signup. When you complete the Apps That Matter newsletter signup on Substack, Substack automatically registers your email address on our subscriber list. We use that list to send product news and release notes through Substack. You can unsubscribe using the link in any newsletter email.'],
      ['koonj-updates', 'Koonj updates', 'The Koonj download page asks for your email address, and optionally your name, organisation and how you plan to use Koonj, before showing the installer. The form is submitted to Formspree, which stores the submission and forwards it to us. With your consent, given by ticking the box on the form, we use these details only to send Koonj release notifications, newsletters and product updates, and to understand who is evaluating Koonj. This list is separate: subscribing to Koonj does not add you to updates about any other Apps That Matter product, and we do not sell or share your details. You can unsubscribe at any time by replying to any update or emailing us, and we will remove your details from the list. Formspree processes submissions under its own privacy policy and may do so in other countries. Subscriber details are kept until you unsubscribe or we stop sending Koonj updates.'],
      ['analytics', 'Analytics', 'With your consent, we use Google Analytics, provided by Google, to understand how the site is used, such as which pages are visited, how visitors arrive, and general device, browser, and approximate location information. Google Analytics sets cookies (named _ga and _ga_…) and processes your IP address to provide this; Google Analytics 4 does not log or store IP addresses. We use these reports only in aggregate to improve the site; we do not use them to identify you, for advertising, or to build advertising profiles. If you decline, Google Analytics is not loaded. You can change your choice at any time with “Cookie settings” in the footer; withdrawing consent stops analytics and removes its cookies from this site. Google processes this data under its own privacy policy and may do so in other countries. Analytics data is kept for no longer than 14 months.'],
      ['booking-a-call', 'Booking a call', 'Selecting a booking link loads Calendly inside a pop-up, connecting your browser to Calendly only when you open it. Calendly may process technical information and use cookies under its own policies. If you submit a booking, Calendly processes the information you provide, such as your name, email address, selected time, and any answers requested by the booking form. Apps That Matter receives the booking details to arrange and manage your meeting. Calendly and any connected calendar provider may process this information in other countries. You can also open the booking page directly in a new tab.'],
      ['hosting-fonts-and-other-providers', 'Hosting, fonts, and other providers', 'Your browser connects to our hosting provider to load this site, to Google Fonts to load its typefaces, and, only if you accept analytics, to Google Analytics. Those providers may process technical information such as your IP address and request details under their own policies. Email passes through your email provider and ours. Following a social or external link takes you to that provider’s service and privacy practices. Providers may process information in other countries.'],
      ['retention-and-sharing', 'Retention and sharing', 'Booking records and enquiry correspondence are kept for as long as needed to address the enquiry, manage any resulting customer relationship, and meet applicable record-keeping or legal requirements. The period depends on the nature of the enquiry and any agreed work. Support tickets, their replies, and attachments are kept while they are needed to provide support and to keep a record of the help given. Access should be limited to people and service providers needed to handle those purposes, or disclosure required by law.'],
      ['your-privacy-choices', 'Your privacy choices', 'You can contact us to ask about information you have provided, request a correction or deletion, or raise a privacy concern. Depending on applicable law, you may also have rights to access, restrict or object to processing, request portability, or complain to your local data protection authority. Requests are considered in light of applicable obligations and any records we must retain.'],
      ['updates-to-this-notice', 'Updates to this notice', 'We will update this notice when the website’s data practices change. The review date at the top of this notice identifies this version. For questions about a specific product or project, contact us before sharing personal or confidential information.'],
    ],
  },
};

export type LegalDocument = keyof typeof notices;


export default function LegalPage({ kind }: { kind: LegalDocument }) {
  const notice = notices[kind];
  const isPrivacy = kind === 'privacy';
  const subject = isPrivacy ? 'Privacy enquiry' : 'Website disclaimer enquiry';

  const link = 'text-action underline-offset-2 hover:underline';

  return (
    <article id={kind} className="mx-auto w-full max-w-[760px] px-5 py-20 md:px-6 md:py-28" aria-labelledby="policy-title">
      <header className="border-b border-hairline pb-10">
        <h1 id="policy-title" className="m-0 font-display text-[44px] font-semibold leading-tight tracking-[-.035em] md:text-[60px]">{notice.title}</h1>
        <p className="m-0 mt-3 text-sm text-faint">Last reviewed <time dateTime={notice.reviewed.date}>{notice.reviewed.label}</time></p>
        <p className="m-0 mt-6 text-xl leading-relaxed text-muted">{notice.summary}</p>
      </header>
      <nav className="my-10 rounded-[22px] bg-surface p-6 md:p-8" aria-labelledby="policy-contents-heading">
        <h2 id="policy-contents-heading" className="m-0 text-xs font-semibold tracking-[.12em] text-faint">CONTENTS</h2>
        <ol className="m-0 mt-4 grid gap-x-8 gap-y-2 p-0 pl-5 text-[15px] marker:text-faint sm:grid-cols-2">
          {notice.sections.map(([id, title]) => (
            <li key={id}><a className={link} href={`#${id}`}>{title}</a></li>
          ))}
          <li><a className={link} href="#legal-contact">Contact</a></li>
        </ol>
      </nav>
      {notice.sections.map(([id, title, text], index) => (
        <section id={id} key={id} className="border-b border-hairline py-8 last:border-0">
          <h2 className="m-0 font-display text-2xl font-semibold tracking-[-.02em]"><span className="mr-2 text-faint">{index + 1}.</span>{title}</h2>
          <p className="m-0 mt-3 text-[17px] leading-relaxed text-ink/80">{text}</p>
        </section>
      ))}
      <section id="legal-contact" className="mt-4 rounded-[22px] bg-surface p-6 md:p-8">
        <h2 className="m-0 font-display text-2xl font-semibold tracking-[-.02em]"><span className="mr-2 text-faint">{notice.sections.length + 1}.</span>Contact</h2>
        <p className="m-0 mt-3 text-[17px] leading-relaxed text-ink/80">Email <a className={link} href={`mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`}>{contactEmail}</a> {isPrivacy ? 'with privacy questions or requests' : 'with questions about this disclaimer'}. For help with a product, use our <a className={link} href={supportSiteUrl} target="_blank" rel="noopener noreferrer">support site</a>.</p>
        {isPrivacy && <p className="m-0 mt-3 text-[17px] leading-relaxed text-ink/80">For provider details, read <a className={link} href="https://substack.com/privacy">Substack’s privacy policy</a>, <a className={link} href="https://calendly.com/legal/privacy-notice" target="_blank" rel="noopener noreferrer">Calendly’s privacy notice</a> and <a className={link} href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">how Google uses information from sites that use its services</a>.</p>}
      </section>
    </article>
  );
}
