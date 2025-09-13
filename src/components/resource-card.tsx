import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import ResourceIcon from './resource-icon';
import type { EnrichedResource } from '@/lib/types';
import { ArrowRight } from 'lucide-react';

export default function ResourceCard({ resource }: { resource: EnrichedResource }) {
  return (
    <Link href={`/resources/${resource.id}`} className="group block">
      <Card className="h-full flex flex-col transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1 overflow-hidden">
        <div className="relative">
          <Image
            src={resource.thumbnailUrl}
            alt={resource.title}
            width={600}
            height={400}
            className="object-cover w-full h-48"
            data-ai-hint={resource.thumbnailAiHint}
          />
          <div className="absolute top-3 right-3">
            <ResourceIcon type={resource.type} />
          </div>
        </div>
        <CardHeader>
          <CardTitle className="font-headline text-xl leading-snug tracking-tight">
            {resource.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-muted-foreground text-sm line-clamp-3">
            {resource.description}
          </p>
        </CardContent>
        <CardFooter className="flex justify-between items-center">
          <Badge variant="secondary">{resource.category}</Badge>
          <div className="flex items-center text-sm font-semibold text-primary transition-transform duration-300 group-hover:translate-x-1">
            Read More <ArrowRight className="ml-1 h-4 w-4" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
