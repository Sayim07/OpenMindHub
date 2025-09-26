
'use client';

import { Leaf, LogIn, LogOut, LayoutDashboard } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { logout } from '@/app/auth/actions';
import type { User } from 'firebase/auth';

export default function Header({ user }: { user: (User & { role?: string }) | null }) {
  const handleLogout = async () => {
    await logout();
  };

  return (
    <header className="bg-background/80 backdrop-blur-sm border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary hover:opacity-90 transition-opacity">
            <Leaf className="h-6 w-6 text-primary" />
            <span className="font-headline">MindScreen</span>
          </Link>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                {user.role === 'admin' && (
                   <Button variant="ghost" asChild>
                    <Link href="/admin">
                      <LayoutDashboard className="mr-2" />
                      Admin Dashboard
                    </Link>
                  </Button>
                )}
                <Button onClick={handleLogout} variant="outline">
                  <LogOut className="mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <Button asChild>
                <Link href="/auth/login">
                  <LogIn className="mr-2" />
                  Login
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
