
'use client';

import { useState, useEffect } from 'react';
import type { Resource } from '@/lib/types';
import { getRecommendations } from '@/app/actions';
import type { RecommendSimilarResourcesOutput } from '@/ai/flows/recommend-similar-resources';
import SimilarResourceCard from './similar-resource-card';
import { Skeleton } from './ui/skeleton';
import { AlertCircle, Zap } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useTranslations } from 'next-intl';

export default function Recommendations({ resource }: { resource: Resource }) {
  const t = useTranslations('Recommendations');
  const [recommendations, setRecommendations] = useState<RecommendSimilarResourcesOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchRecommendations() {
      try {
        setLoading(true);
        setError(null);
        const result = await getRecommendations({
          resourceContent: resource.content,
          currentResourceId: resource.id,
        });
        setRecommendations(result);
      } catch (e) {
        setError(t('error'));
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    fetchRecommendations();
  }, [resource.id, resource.content, t]);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold font-headline tracking-tight text-primary-foreground flex items-center gap-2">
        <Zap className="text-primary h-6 w-6" />
        {t('title')}
      </h2>
      
      {loading && (
        <div className="space-y-4">
          <Skeleton className="h-28 w-full rounded-lg" />
          <Skeleton className="h-28 w-full rounded-lg" />
          <Skeleton className="h-28 w-full rounded-lg" />
        </div>
      )}

      {error && (
         <Alert variant="destructive">
           <AlertCircle className="h-4 w-4" />
           <AlertTitle>{t('errorTitle')}</AlertTitle>
           <AlertDescription>
             {error}
           </AlertDescription>
         </Alert>
      )}

      {!loading && !error && recommendations && (
        recommendations.length > 0 ? (
          <div className="space-y-4">
            {recommendations.map((rec, index) => (
              <SimilarResourceCard key={rec.resourceId + index} recommendation={rec} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-sm">{t('noneFound')}</p>
        )
      )}
    </div>
  );
}
