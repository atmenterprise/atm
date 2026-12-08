import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '../../lib/utils';

export const Tabs = TabsPrimitive.Root;

const listVariants = cva('inline-flex max-w-full flex-nowrap items-center overflow-x-auto [scrollbar-width:none] gap-1 rounded-full p-1', {
  variants: {
    tone: {
      light: 'bg-surface',
      dark: 'bg-white/10',
    },
  },
  defaultVariants: { tone: 'light' },
});

const triggerVariants = cva(
  'inline-flex items-center gap-2 whitespace-nowrap rounded-full border-0 px-4 py-2 text-sm font-medium transition-[background-color,color,box-shadow] duration-200 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      tone: {
        light: 'bg-transparent text-muted hover:text-ink data-[state=active]:bg-white data-[state=active]:text-ink data-[state=active]:shadow-[0_1px_3px_rgb(0_0_0/.1),0_0_0_.5px_rgb(0_0_0/.04)]',
        dark: 'bg-transparent text-white/65 hover:text-white data-[state=active]:bg-white data-[state=active]:text-ink',
      },
    },
    defaultVariants: { tone: 'light' },
  },
);

export function TabsList({ className, tone, ...props }: ComponentProps<typeof TabsPrimitive.List> & VariantProps<typeof listVariants>) {
  return <TabsPrimitive.List className={cn(listVariants({ tone }), className)} {...props} />;
}

export function TabsTrigger({ className, tone, ...props }: ComponentProps<typeof TabsPrimitive.Trigger> & VariantProps<typeof triggerVariants>) {
  return <TabsPrimitive.Trigger className={cn(triggerVariants({ tone }), className)} {...props} />;
}

export function TabsContent({ className, ...props }: ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content className={cn('outline-none data-[state=active]:animate-fade-in', className)} {...props} />;
}
