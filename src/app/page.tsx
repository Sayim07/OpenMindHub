import Header from '@/components/layout/header';
import ResourceHub from '@/components/resource-hub';
import { resources } from '@/lib/resources';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Chatbot from '@/components/chatbot';

export default function Home() {
  const allResources = resources.map(resource => {
    const thumbnail = PlaceHolderImages.find(img => img.id === resource.thumbnailId);
    return {
      ...resource,
      thumbnailUrl: thumbnail?.imageUrl || 'https://picsum.photos/seed/placeholder/600/400',
      thumbnailAiHint: thumbnail?.imageHint || 'abstract',
    };
  });

  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="container mx-auto py-8 px-4">
          <div className="mb-12 bg-card p-8 rounded-lg shadow-lg">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold font-headline text-primary-foreground mb-4">
                  Check Your Mental Wellness
                </h2>
                <p className="text-muted-foreground mb-6">
                  Take a quick, confidential screening test to better understand your emotional well-being. This is not a diagnosis, but a tool to help you reflect on your mental health.
                </p>
                <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href="/screening-test">Start Screening Test</Link>
                </Button>
              </div>
              <div className="hidden md:block relative h-64 rounded-lg overflow-hidden bg-muted">
                <Image
                  src="https://plus.unsplash.com/premium_photo-1687202582054-0ccda0dabe16?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d29tYW4lMjBwZWFjZXxlbnwwfHwwfHx8MA=="
                  alt="A woman's hand gently holding a white feather."
                  fill
                  style={{ objectFit: 'cover' }}
                  data-ai-hint="peace symbols"
                  className="opacity-80"
                />
              </div>
            </div>
          </div>
        </div>
        <ResourceHub resources={allResources} />
      </main>
      <Chatbot />
    </>
  );
}
