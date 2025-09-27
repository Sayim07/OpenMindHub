
'use client';

import { Leaf } from 'lucide-react';
import {Link} from '@/navigation';
import LanguageSwitcher from '@/components/language-switcher';

export default function Header() {
  return (
    <header className="bg-background/80 backdrop-blur-sm border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary hover:opacity-90 transition-opacity">
            <Leaf className="h-6 w-6 text-primary" />
            <span className="font-headline">MindScreen</span>
          </Link>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
