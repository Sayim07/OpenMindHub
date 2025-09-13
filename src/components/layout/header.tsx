import { Leaf } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-card/80 backdrop-blur-sm border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary-foreground hover:opacity-90 transition-opacity">
            <Leaf className="h-6 w-6 text-primary" />
            <span className="font-headline text-primary">MindScreen</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
