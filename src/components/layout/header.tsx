
'use client';

import { Leaf, LayoutDashboard } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="bg-background/80 backdrop-blur-sm border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary hover:opacity-90 transition-opacity">
            <Leaf className="h-6 w-6 text-primary" />
            <span className="font-headline">MindScreen</span>
          </Link>
          <div className="flex items-center gap-4">
              <Button variant="ghost" asChild>
                <Link href="/admin">
                  <LayoutDashboard className="mr-2" />
                  Admin Dashboard
                </Link>
              </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
