import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import type { ComponentProps } from 'react';
import { cn } from '../../lib/utils';

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

export function DialogContent({ className, children, closeLabel = 'Close', hideClose = false, overlayClassName, ...props }: ComponentProps<typeof DialogPrimitive.Content> & {
  closeLabel?: string;
  hideClose?: boolean;
  overlayClassName?: string;
}) {
  return <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay className={cn('fixed inset-0 z-[80] bg-black/40 backdrop-blur-sm data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out', overlayClassName)} />
    <DialogPrimitive.Content
      className={cn(
        'fixed left-1/2 top-1/2 z-[90] flex max-h-[calc(100dvh-32px)] w-[calc(100vw-32px)] max-w-xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[22px] bg-white text-ink shadow-pop outline-none',
        'data-[state=open]:animate-pop-in data-[state=closed]:animate-pop-out',
        className,
      )}
      {...props}
    >
      {children}
      {!hideClose && <DialogPrimitive.Close
        className="absolute right-4 top-4 grid size-8 place-items-center rounded-full bg-surface text-muted transition-colors hover:bg-[#e8e8ed] hover:text-ink"
        aria-label={closeLabel}
      ><X size={16} aria-hidden="true" /></DialogPrimitive.Close>}
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>;
}

export function DialogTitle({ className, ...props }: ComponentProps<typeof DialogPrimitive.Title>) {
  return <DialogPrimitive.Title className={cn('m-0 font-display text-[28px] font-semibold leading-tight tracking-[-.02em]', className)} {...props} />;
}

export function DialogDescription({ className, ...props }: ComponentProps<typeof DialogPrimitive.Description>) {
  return <DialogPrimitive.Description className={cn('m-0 text-[15px] leading-relaxed text-muted', className)} {...props} />;
}
