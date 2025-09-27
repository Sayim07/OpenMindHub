
'use client';

import Header from '@/components/layout/header';
import ResourceHub from '@/components/resource-hub';
import { resources } from '@/lib/resources';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Chatbot from '@/components/chatbot';
import InteractiveHero from '@/components/interactive-hero';
import FeaturesSection from '@/components/features-section';
import type { EnrichedResource } from '@/lib/types';
import { useMemo } from 'react';
import { useLocale } from 'next-intl';

export default function StudentPage() {
  const locale = useLocale();

  const allResources: EnrichedResource[] = useMemo(() =>
    resources
      .map(resource => {
        const thumbnail = PlaceHolderImages.find(img => img.id === resource.thumbnailId);
        return {
          ...resource,
          thumbnailUrl: thumbnail?.imageUrl || 'https://picsum.photos/seed/placeholder/600/400',
          thumbnailAiHint: thumbnail?.imageHint || 'abstract',
        };
      })
  , [locale]);
  
  return (
    <>
      <Header />
      <main className="flex-1">
        <InteractiveHero />

        <FeaturesSection />
        
        <ResourceHub resources={allResources} />
      </main>
      <Chatbot />
    </>
  );
}
