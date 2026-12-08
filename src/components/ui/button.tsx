import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '../../lib/utils';

export const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-[-.01em] transition-[background-color,color,box-shadow,transform] duration-200 active:scale-[.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-ink text-white hover:bg-[#333336]',
        secondary: 'bg-white text-ink shadow-[inset_0_0_0_1px_var(--color-line)] hover:bg-surface',
        light: 'bg-white text-ink hover:bg-[#e8e8ed]',
        outlineLight: 'text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/.35)] hover:bg-white/10',
        ghost: 'text-ink hover:bg-black/5',
        link: 'rounded-none px-0 text-action hover:underline underline-offset-4 active:scale-100',
      },
      size: {
        sm: 'h-8 px-3.5 text-[13px] [&_svg]:size-3.5',
        md: 'h-10 px-5 text-sm [&_svg]:size-4',
        lg: 'h-12 px-6 text-[15px] [&_svg]:size-4',
        icon: 'size-9 [&_svg]:size-[18px]',
      },
    },
    compoundVariants: [{ variant: 'link', className: 'h-auto px-0' }],
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

export function Button({ className, variant, size, asChild = false, ...props }: ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Component = asChild ? Slot : 'button';
  return <Component className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
