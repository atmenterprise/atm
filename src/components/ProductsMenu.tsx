import { ChevronDown } from 'lucide-react';
import { products, productsUrl, statusLabels } from '../products';
import ProductIcon from './ProductIcon';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { cn } from '../lib/utils';

export default function ProductsMenu({ className }: { homePath?: string; className?: string }) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger className={cn('group inline-flex items-center gap-1 border-0 bg-transparent outline-none data-[state=open]:text-ink', className)}>
        Products
        <ChevronDown size={13} aria-hidden="true" className="transition-transform duration-200 group-data-[state=open]:rotate-180" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>Products</DropdownMenuLabel>
        {products.map(product => (
          <DropdownMenuItem key={product.id} asChild>
            <a href={product.url}>
              <ProductIcon product={product} className="size-9 rounded-[10px]" />
              <span className="grid gap-0.5">
                <strong className="text-sm font-semibold">{product.name}</strong>
                <small className="text-xs text-muted">{product.category}{product.status === 'soon' && <> · {statusLabels.soon}</>}</small>
              </span>
            </a>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <a href={productsUrl} className="text-[13px] text-action">All products</a>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
