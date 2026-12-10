import { useState, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogClose, DialogContent, DialogTitle } from './ui/dialog';
import { cn } from '../lib/utils';

export type ProductNavLink = { href: string; label: string; current?: boolean; icon?: ReactNode; external?: boolean };

/*
 * Sticky product sub-navigation shared by the Koonj and OpenMarkdown pages:
 * brand on the left, section links and actions on the right, and a full-screen
 * Radix dialog for the menu on small screens.
 */
export default function ProductNav({ brand, brandHref, brandLabel, links, actions, mobileLinks, label, mobileLabel }: {
  brand: ReactNode;
  brandHref: string;
  brandLabel: string;
  links: ReactNode;
  actions: ReactNode;
  mobileLinks: (close: () => void) => ReactNode;
  label: string;
  mobileLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return <>
    <header className="sticky top-0 z-50 border-b border-black/[.07] bg-white/80 font-sans backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-[60px] max-w-[1120px] items-center justify-between gap-4 px-5 md:px-6">
        <a className="flex shrink-0 items-center gap-2.5 rounded-lg text-ink" href={brandHref} onClick={close} aria-label={brandLabel}>{brand}</a>
        <div className="flex min-w-0 items-center gap-1">
          <nav className="mr-2 hidden items-center gap-0.5 xl:flex" aria-label={label}>{links}</nav>
          {actions}
          <Button variant="ghost" size="icon" className="xl:hidden" onClick={() => setOpen(true)} aria-expanded={open} aria-label="Open navigation">
            <Menu aria-hidden="true" />
          </Button>
        </div>
      </div>
    </header>
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        hideClose
        aria-describedby={undefined}
        overlayClassName="bg-white/60"
        className="left-0 top-0 h-dvh max-h-none w-full max-w-none translate-x-0 translate-y-0 rounded-none bg-white font-sans backdrop-blur-xl data-[state=open]:animate-sheet-in"
      >
        <DialogTitle className="sr-only">{mobileLabel}</DialogTitle>
        <div className="flex h-[60px] shrink-0 items-center justify-between px-5">
          <a className="flex items-center gap-2.5 text-ink" href={brandHref} onClick={close} aria-label={brandLabel}>{brand}</a>
          <DialogClose asChild><Button variant="ghost" size="icon" aria-label="Close navigation"><X aria-hidden="true" /></Button></DialogClose>
        </div>
        <nav className="flex flex-1 flex-col overflow-y-auto px-8 pb-10 pt-4" aria-label={mobileLabel}>{mobileLinks(close)}</nav>
      </DialogContent>
    </Dialog>
  </>;
}

export const productNavLink = 'whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] text-ink/75 transition-colors hover:text-ink aria-[current]:font-medium aria-[current]:text-ink';
export const productNavMobileLink = 'flex items-center gap-3 border-b border-hairline py-3.5 font-display text-[22px] font-semibold tracking-[-.02em] text-ink [&_svg]:size-5 [&_svg]:text-faint';

export function ProductBrand({ logo, name, tagline, className }: { logo: string; name: ReactNode; tagline: string; className?: string }) {
  return <>
    <img className="size-8 rounded-[9px]" src={logo} width="32" height="32" alt="" />
    <span className={cn('grid leading-none', className)}>
      <span className="font-display text-[19px] font-semibold tracking-[-.02em]">{name}</span>
      <small className="mt-1 text-[8.5px] font-semibold tracking-[.16em] text-faint">{tagline}</small>
    </span>
  </>;
}
