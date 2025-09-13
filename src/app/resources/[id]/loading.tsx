import Header from '@/components/layout/header';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function Loading() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="container mx-auto py-8 px-4">
          <div className="mb-8">
             <Button variant="ghost" asChild>
              <Link href="/" className="flex items-center text-primary">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to All Resources
              </Link>
            </Button>
          </div>
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="flex gap-2">
                    <Skeleton className="h-6 w-20 rounded-full" />
                    <Skeleton className="h-6 w-20 rounded-full" />
                  </div>
                </div>
                <Skeleton className="h-10 w-3/4" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-5/6" />
              </div>

              <Skeleton className="h-96 w-full rounded-lg" />
            </div>

            <aside className="lg:col-span-1 space-y-8">
              <Skeleton className="aspect-video w-full rounded-lg" />
              <div className="space-y-4">
                <Skeleton className="h-8 w-1/2" />
                <div className="space-y-4">
                  <Skeleton className="h-24 w-full rounded-lg" />
                  <Skeleton className="h-24 w-full rounded-lg" />
                  <Skeleton className="h-24 w-full rounded-lg" />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}
