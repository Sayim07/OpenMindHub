import Header from '@/components/layout/header';
import ResourceHub from '@/components/resource-hub';
import { resources } from '@/lib/resources';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Chatbot from '@/components/chatbot';
import { ArrowRight, Smile, Voicemail, Ear, HeartHandshake } from 'lucide-react';

const features = [
  {
    icon: <Smile className="h-10 w-10 text-primary" />,
    title: 'Face Expression Detection',
    description: 'Identifies student emotions (happy, sad, stressed) using computer vision.',
  },
  {
    icon: <Voicemail className="h-10 w-10 text-primary" />,
    title: 'Audio Emotion Analysis',
    description: 'Detects stress or anxiety from voice tone during interactions.',
  },
  {
    icon: <Ear className="h-10 w-10 text-primary" />,
    title: 'Audio Chat Support',
    description: 'Enables natural, voice-based conversations for better accessibility and comfort.',
  },
  {
    icon: <HeartHandshake className="h-10 w-10 text-primary" />,
    title: 'Human-like Experience',
    description: 'Combines visual, vocal, and conversational AI to provide empathetic mental health support.',
  },
];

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

        <section className="bg-background py-16 sm:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold font-headline tracking-tight">An Empathetic, AI-Powered Companion</h2>
              <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
                Our innovative features are designed to provide a supportive and understanding experience.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="text-center p-6 bg-card rounded-lg shadow-sm hover:shadow-lg transition-shadow">
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold font-headline mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        <ResourceHub resources={allResources} />
      </main>
      <Chatbot />
    </>
  );
}
