import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import type { RecommendSimilarResourcesOutput } from '@/ai/flows/recommend-similar-resources';

type Recommendation = RecommendSimilarResourcesOutput[0];

export default function SimilarResourceCard({ recommendation }: { recommendation: Recommendation }) {
  const isLink = !recommendation.resourceId.startsWith('#');

  const CardBody = (
    <Card className="group transition-all duration-300 ease-in-out hover:bg-card/90 hover:border-primary/50">
      <div className="p-4 flex items-start gap-4">
        <div className="flex-1">
          <CardTitle className="text-base font-bold font-headline leading-tight tracking-tight">
            {recommendation.title}
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
            {recommendation.description}
          </p>
        </div>
        {isLink && <ArrowRight className="h-5 w-5 text-primary self-center transition-transform group-hover:translate-x-1" />}
      </div>
    </Card>
  );

  if (isLink) {
    return (
      <Link href={`/resources/${recommendation.resourceId}`} className="block">
        {CardBody}
      </Link>
    );
  }

  return <div>{CardBody}</div>;
}
