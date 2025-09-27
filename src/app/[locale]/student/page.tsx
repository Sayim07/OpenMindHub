
'use client';

import Header from '@/components/layout/header';
import ResourceHub from '@/components/resource-hub';
import { resources } from '@/lib/resources';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Chatbot from '@/components/chatbot';
import InteractiveHero from '@/components/interactive-hero';
import FeaturesSection from '@/components/features-section';

export default function StudentPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <InteractiveHero />
        <FeaturesSection />
        <ResourceHub resources={resources} placeholderImages={PlaceHolderImages} />
      </main>
      <Chatbot />
    </>
  );
}
