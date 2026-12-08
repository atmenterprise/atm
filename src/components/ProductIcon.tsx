import type { Product } from '../products';
import { cn } from '../lib/utils';

export default function ProductIcon({ product, className }: { product: Product; className?: string }) {
  return product.icon
    ? <img className={cn('size-12 shrink-0 rounded-xl', className)} src={product.icon} alt="" width="48" height="48" />
    : <span className={cn('grid size-12 shrink-0 place-items-center rounded-xl bg-surface text-muted', className)} aria-hidden="true">✳</span>;
}
