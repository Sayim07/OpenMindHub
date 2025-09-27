
'use client';

import {Link} from '@/navigation';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import ResourceIcon from './resource-icon';
import type { EnrichedResource } from '@/lib/types';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function ResourceCard({ resource }: { resource: EnrichedResource }) {
  const t = useTranslations('ResourceCard');
  return (
    <Link href={`/resources/${resource.id}`} className="group block">
      <Card className="h-full flex flex-col transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 overflow-hidden">
        <div className="relative w-full h-48">
          <Image
            src={resource.thumbnailUrl}
            alt={resource.title}
            fill
            style={{ objectFit: 'cover' }}
            data-ai-hint={resource.thumbnailAiHint}
            className="transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
           <div className="absolute top-3 right-3">
             <ResourceIcon type={resource.type} isCardIcon={true} />
           </div>
        </div>
        <CardHeader>
          <CardTitle className="font-headline text-lg leading-snug tracking-tight">
            {resource.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-muted-foreground text-sm line-clamp-3">
            {resource.description}
          </p>
        </CardContent>
        <CardFooter className="flex justify-between items-center pt-2">
          <Badge variant="secondary">{resource.category}</Badge>
          <div className="flex items-center text-sm font-semibold text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {t('readMore')} <ArrowRight className="ml-1 h-4 w-4" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
