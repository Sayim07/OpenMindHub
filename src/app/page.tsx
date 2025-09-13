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
                  src="https://images.unsplash.com/photo-1596823993233-903b8d1a1b1d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGZlYXRoZXIlMjBoYW5kfGVufDB8fDB8fHww"
                  alt="A feather floating above an open hand"
                  fill
                  style={{ objectFit: 'cover' }}
                  data-ai-hint="feather hand"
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
