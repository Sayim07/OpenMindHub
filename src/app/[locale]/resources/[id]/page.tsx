

import { resources } from '@/lib/resources';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import {Link} from '@/navigation';
import Header from '@/components/layout/header';
import Recommendations from '@/components/recommendations';
import { Badge } from '@/components/ui/badge';
import ResourceIcon from '@/components/resource-icon';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import type { EnrichedResource } from '@/lib/types';
import type { Metadata, ResolvingMetadata } from 'next';
import { getTranslations } from 'next-intl/server';

type Props = {
  params: { id: string, locale: string };
};

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { id, locale } = params;
  const t = await getTranslations({locale, namespace: 'Metadata'});
  const resource = resources.find((r) => r.id === id);

  if (!resource) {
    return {
      title: t('resourceNotFound'),
    };
  }

  return {
    title: `${resource.title} | ${t('title')}`,
    description: resource.description,
  };
}

export function generateStaticParams() {
  return resources.map((resource) => ({
    id: resource.id,
  }));
}

export default async function ResourcePage({ params }: { params: { id: string, locale: string } }) {
  const t = await getTranslations({locale: params.locale, namespace: 'ResourcePage'});
  const resource = resources.find((r) => r.id === params.id);

  if (!resource) {
    notFound();
  }

  const thumbnail = PlaceHolderImages.find(img => img.id === resource.thumbnailId);
  const enrichedResource: EnrichedResource = {
    ...resource,
    thumbnailUrl: thumbnail?.imageUrl || 'https://picsum.photos/seed/placeholder/1200/600',
    thumbnailAiHint: thumbnail?.imageHint || 'abstract',
  };

  const renderContent = () => {
    switch (enrichedResource.type) {
      case 'Video':
        return (
          <div className="aspect-video w-full">
            <iframe
              width="100%"
              height="100%"
              src={enrichedResource.contentUrl}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded-lg"
            ></iframe>
          </div>
        );
      case 'Audio':
        return (
          <div className="bg-muted p-6 rounded-lg text-center">
            <p className="text-muted-foreground mb-4">{t('audioPrompt')}</p>
            <Button asChild>
              <a href={enrichedResource.contentUrl} target="_blank" rel="noopener noreferrer">
                {t('listenNow')}
              </a>
            </Button>
          </div>
        );
      case 'Text':
        return (
          <div className="prose prose-lg max-w-none text-foreground leading-relaxed">
            {enrichedResource.content.split('\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="container mx-auto py-8 px-4">
          <div className="mb-8">
            <Button variant="ghost" asChild>
              <Link href="/student" className="flex items-center text-primary">
                <ArrowLeft className="mr-2 h-4 w-4" />
                {t('backButton')}
              </Link>
            </Button>
          </div>
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <span className="relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full">
                    <ResourceIcon type={enrichedResource.type} />
                  </span>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{enrichedResource.category}</Badge>
                    <Badge variant="outline">{enrichedResource.language}</Badge>
                  </div>
                </div>
                <h1 className="text-4xl font-bold font-headline tracking-tight text-primary-foreground">
                  {enrichedResource.title}
                </h1>
                <p className="text-xl text-muted-foreground">{enrichedResource.description}</p>
              </div>

               <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-lg">
                <Image
                    src={enrichedResource.thumbnailUrl}
                    alt={enrichedResource.title}
                    fill
                    style={{ objectFit: 'cover' }}
                    data-ai-hint={enrichedResource.thumbnailAiHint}
                    priority
                  />
              </div>

              <div className="bg-card p-6 rounded-lg shadow-sm border">
                {renderContent()}
              </div>
            </div>

            <aside className="lg:col-span-1 space-y-8">
              <Recommendations resource={enrichedResource} />
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}
