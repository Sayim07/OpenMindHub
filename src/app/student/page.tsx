import Header from '@/components/layout/header';
import ResourceHub from '@/components/resource-hub';
import { resources } from '@/lib/resources';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Chatbot from '@/components/chatbot';
import InteractiveHero from '@/components/interactive-hero';
import FeaturesSection from '@/components/features-section';
import { cookies } from 'next/headers';
import type { User } from 'firebase/auth';

export default function StudentPage() {
  const allResources = resources.map(resource => {
    const thumbnail = PlaceHolderImages.find(img => img.id === resource.thumbnailId);
    return {
      ...resource,
      thumbnailUrl: thumbnail?.imageUrl || 'https://picsum.photos/seed/placeholder/600/400',
      thumbnailAiHint: thumbnail?.imageHint || 'abstract',
    };
  });
  
  const cookieStore = cookies();
  const userCookie = cookieStore.get('user');
  const user = userCookie ? JSON.parse(userCookie.value) as User & { role?: string } : null;

  return (
    <>
      <Header user={user} />
      <main className="flex-1">
        <InteractiveHero />

        <FeaturesSection />
        
        <ResourceHub resources={allResources} />
      </main>
      <Chatbot />
    </>
  );
}
