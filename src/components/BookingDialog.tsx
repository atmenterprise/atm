import { useState } from 'react';
import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from './ui/dialog';

export const bookingUrl = 'https://calendly.com/atmenterprise23/30min';

export default function BookingDialog({ onClose }: { onClose: () => void }) {
  const [loading, setLoading] = useState(true);
  const embedUrl = new URL(bookingUrl);
  embedUrl.searchParams.set('embed_domain', window.location.host);
  embedUrl.searchParams.set('embed_type', 'PopupText');
  embedUrl.searchParams.set('primary_color', '0066cc');
  embedUrl.searchParams.set('background_color', 'ffffff');
  embedUrl.searchParams.set('text_color', '1d1d1f');

  return (
    <Dialog open onOpenChange={open => { if (!open) onClose(); }}>
      <DialogContent closeLabel="Close booking calendar" className="h-[min(860px,calc(100dvh-32px))] max-w-4xl font-sans">
        <div className="shrink-0 px-6 pb-4 pt-6 pr-16 sm:px-8 sm:pt-8">
          <p className="m-0 mb-2 inline-flex items-center gap-2 text-xs font-semibold tracking-[.08em] text-brand-ink"><CalendarDays size={14} aria-hidden="true" /> LET’S TALK ABOUT YOUR IDEA</p>
          <DialogTitle>Book a 30-minute call</DialogTitle>
          <DialogDescription className="mt-1.5">Choose a time that works for you. Scheduling is provided by Calendly.</DialogDescription>
        </div>
        <div className="relative min-h-0 flex-1 border-y border-hairline bg-white">
          {loading && <p className="absolute inset-0 m-0 grid place-items-center text-sm text-muted" role="status">Loading available times…</p>}
          <iframe className="relative block size-full border-0" src={embedUrl.toString()} title="Schedule a 30-minute meeting with Apps That Matter" onLoad={() => setLoading(false)} />
        </div>
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 bg-surface px-6 py-3.5 text-[13px] text-muted sm:px-8">
          <span>Calendar not loading?</span>
          <a className="inline-flex items-center gap-1 font-medium text-action hover:underline underline-offset-4" href={bookingUrl} target="_blank" rel="noopener noreferrer">Open Calendly in a new tab <ArrowUpRight size={14} /></a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
