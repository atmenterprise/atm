import { Coffee } from 'lucide-react';

export const coffeeUrl = 'https://buymeacoffee.com/atmenterpr4';

export default function CoffeeLink({ className, onClick }: { className?: string; onClick?: () => void }) {
  return <a className={className} href={coffeeUrl} target="_blank" rel="noreferrer" onClick={onClick}>
    <Coffee size={16} aria-hidden="true" style={{ display: 'inline-block', verticalAlign: 'text-bottom' }} /> Buy us a coffee
  </a>;
}
