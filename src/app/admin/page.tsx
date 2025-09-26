import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { LayoutDashboard, ArrowLeft } from 'lucide-react';
import Header from '@/components/layout/header';

export default function AdminPage() {
  return (
    <>
    <Header />
    <div className="flex-1 flex flex-col items-center justify-center bg-background text-center p-4">
      <LayoutDashboard className="w-16 h-16 text-primary mb-4" />
      <h1 className="text-4xl font-bold font-headline mb-2">Admin Dashboard</h1>
      <p className="text-muted-foreground mb-6 max-w-md">
        This is the admin area. You can manage users, resources, and settings from here.
      </p>
      <Button asChild variant="outline">
        <Link href="/">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Role Selection
        </Link>
      </Button>
    </div>
    </>
  );
}
