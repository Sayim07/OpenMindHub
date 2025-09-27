
'use client';

import Header from '@/components/layout/header';
import ResourceHub from '@/components/resource-hub';
import { resources } from '@/lib/resources';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Chatbot from '@/components/chatbot';
import InteractiveHero from '@/components/interactive-hero';
import FeaturesSection from '@/components/features-section';
import { useTranslations } from 'next-intl';
import type { EnrichedResource } from '@/lib/types';
import { useMemo } from 'react';


export default function StudentPage() {
  const t = useTranslations('ResourceHub');

  const translatedCategories: {[key: string]: string} = useMemo(() => ({
    'General': t('categories.General'),
    'Stress': t('categories.Stress'),
    'Anxiety': t('categories.Anxiety'),
    'Sleep': t('categories.Sleep'),
  }), [t]);

  const allResources: EnrichedResource[] = useMemo(() => resources
    .map(resource => {
      const thumbnail = PlaceHolderImages.find(img => img.id === resource.thumbnailId);
      return {
        ...resource,
        category: translatedCategories[resource.category as keyof typeof translatedCategories] || resource.category,
        thumbnailUrl: thumbnail?.imageUrl || 'https://picsum.photos/seed/placeholder/600/400',
        thumbnailAiHint: thumbnail?.imageHint || 'abstract',
      };
  }), [translatedCategories]);
  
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
