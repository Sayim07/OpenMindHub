
import Header from '@/components/layout/header';
import ResourceHub from '@/components/resource-hub';
import { resources } from '@/lib/resources';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Chatbot from '@/components/chatbot';
import InteractiveHero from '@/components/interactive-hero';
import FeaturesSection from '@/components/features-section';
import { getTranslations } from 'next-intl/server';
import type { EnrichedResource } from '@/lib/types';


export default async function StudentPage({params: {locale}}: {params: {locale: string}}) {
  const t = await getTranslations({locale, namespace: 'ResourceHub'});

  const translatedCategories: {[key: string]: string} = {
    'General': t('categories.General'),
    'Stress': t('categories.Stress'),
    'Anxiety': t('categories.Anxiety'),
    'Sleep': t('categories.Sleep'),
  };

  const allResources: EnrichedResource[] = resources
    .filter(resource => resource.language.toLowerCase() === locale)
    .map(resource => {
      const thumbnail = PlaceHolderImages.find(img => img.id === resource.thumbnailId);
      return {
        ...resource,
        // The resource title, desc, content are already in their own language
        // But the category needs to be translated for the UI
        category: translatedCategories[resource.category as keyof typeof translatedCategories] || resource.category,
        thumbnailUrl: thumbnail?.imageUrl || 'https://picsum.photos/seed/placeholder/600/400',
        thumbnailAiHint: thumbnail?.imageHint || 'abstract',
      };
  });
  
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
