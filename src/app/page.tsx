import Header from '@/components/layout/header';
import ResourceHub from '@/components/resource-hub';
import { resources } from '@/lib/resources';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Chatbot from '@/components/chatbot';
import { ArrowRight } from 'lucide-react';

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
        <section className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center text-center text-white overflow-hidden">
            <div className="absolute inset-0 bg-primary/80 z-10" />
            <Image
                src="https://plus.unsplash.com/premium_photo-1687202582054-0ccda0dabe16?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d29tYW4lMjBwZWFjZXxlbnwwfHwwfHx8MA=="
                alt="A woman's hand gently holding a white feather."
                fill
                style={{ objectFit: 'cover' }}
                data-ai-hint="peace symbols"
                className="opacity-80"
                priority
            />
            <div className="relative z-20 container mx-auto px-4">
                <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4 text-primary-foreground drop-shadow-md">
                    Check Your Mental Wellness
                </h1>
                <p className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto mb-8 drop-shadow-sm">
                  Take a quick, confidential screening test to better understand your emotional well-being. This is not a diagnosis, but a tool to help you reflect on your mental health.
                </p>
                <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
                  <Link href="/screening-test">
                    Start Screening Test
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
            </div>
        </section>
        <ResourceHub resources={allResources} />
      </main>
      <Chatbot />
    </>
  );
}
