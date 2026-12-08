import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { Plus } from 'lucide-react';
import type { ComponentProps } from 'react';
import { cn } from '../../lib/utils';

export const Accordion = AccordionPrimitive.Root;

export function AccordionItem({ className, ...props }: ComponentProps<typeof AccordionPrimitive.Item>) {
  return <AccordionPrimitive.Item className={cn('border-b border-hairline first:border-t', className)} {...props} />;
}

export function AccordionTrigger({ className, children, ...props }: ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return <AccordionPrimitive.Header className="m-0 flex">
    <AccordionPrimitive.Trigger
      className={cn('group flex flex-1 items-center justify-between gap-6 border-0 bg-transparent py-5 text-left font-sans text-[17px] font-semibold tracking-[-.01em] text-ink', className)}
      {...props}
    >
      {children}
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface text-muted transition-[transform,background-color,color] duration-300 group-hover:text-ink group-data-[state=open]:rotate-45 group-data-[state=open]:bg-ink group-data-[state=open]:text-white" aria-hidden="true">
        <Plus size={15} />
      </span>
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>;
}

export function AccordionContent({ className, children, ...props }: ComponentProps<typeof AccordionPrimitive.Content>) {
  return <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down" {...props}>
    <div className={cn('pb-6 pr-12 text-[15px] leading-relaxed text-muted', className)}>{children}</div>
  </AccordionPrimitive.Content>;
}
