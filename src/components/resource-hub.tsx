
'use client';

import { useState, useMemo, useEffect } from 'react';
import type { Resource, EnrichedResource } from '@/lib/types';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import ResourceCard from './resource-card';
import { Search, BrainCircuit, ShieldAlert, BedDouble, Globe } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useOnScrollFadeIn } from '@/hooks/useOnScrollFadeIn';

export default function ResourceHub({ resources, placeholderImages }: { resources: Resource[], placeholderImages: ImagePlaceholder[] }) {
  const t = useTranslations('ResourceHub');
  const { ref, style } = useOnScrollFadeIn();

  const categories = useMemo(() => ([
    { key: 'All', label: t('categories.All'), icon: <Globe className="w-4 h-4 mr-2" /> },
    { key: 'General', label: t('categories.General'), icon: <Globe className="w-4 h-4 mr-2" /> },
    { key: 'Stress', label: t('categories.Stress'), icon: <BrainCircuit className="w-4 h-4 mr-2" /> },
    { key: 'Anxiety', label: t('categories.Anxiety'), icon: <ShieldAlert className="w-4 h-4 mr-2" /> },
    { key: 'Sleep', label: t('categories.Sleep'), icon: <BedDouble className="w-4 h-4 mr-2" /> },
  ]), [t]);
  
  const allResources: EnrichedResource[] = useMemo(() =>
    resources.map(resource => {
      const thumbnail = placeholderImages.find(img => img.id === resource.thumbnailId);
      return {
        ...resource,
        thumbnailUrl: thumbnail?.imageUrl || 'https://picsum.photos/seed/placeholder/600/400',
        thumbnailAiHint: thumbnail?.imageHint || 'abstract',
      };
    })
  , [resources, placeholderImages]);

  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [searchTerm]);

  const filteredResources = useMemo(() => {
    return allResources.filter(resource => {
      const matchesCategory = selectedCategory === 'All' || resource.category === selectedCategory;
      const matchesSearch = debouncedSearchTerm.trim() === '' ||
        resource.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        resource.description.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
      
      return matchesCategory && matchesSearch;
    });
  }, [allResources, debouncedSearchTerm, selectedCategory]);


  return (
    <div ref={ref} style={style} className="bg-background">
      <div className="container mx-auto py-12 px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold font-headline tracking-tight">{t('title')}</h2>
          <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
            {t('description')}
          </p>
        </div>
        
        <div className="mb-8 p-4 bg-muted/50 rounded-lg flex flex-col md:flex-row items-center gap-4">
          <div className="w-full md:flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder={t('searchPlaceholder')}
              className="pl-10 text-base h-12"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label={t('searchPlaceholder')}
            />
          </div>
        </div>
      
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map(category => {
            // 'All' is a special case
            if (category.key === 'All') {
              return (
                <Button
                  key={category.key}
                  variant={selectedCategory === category.key ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(category.key)}
                  className="rounded-full"
                  size="sm"
                >
                  {category.label}
                </Button>
              )
            }
            return (
              <Button
                key={category.key}
                variant={selectedCategory === category.key ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category.key)}
                className="rounded-full flex items-center"
                size="sm"
              >
                {category.icon}
                {category.label}
              </Button>
            )
          })}
        </div>

        {filteredResources.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredResources.map(resource => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-card rounded-lg">
            <p className="text-xl font-semibold text-foreground">{t('noResults')}</p>
            <p className="text-muted-foreground mt-2">{t('noResultsHint')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
