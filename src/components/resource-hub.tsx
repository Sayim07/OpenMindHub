'use client';

import { useState, useMemo, useEffect } from 'react';
import type { EnrichedResource, ResourceCategory, ResourceLanguage } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import ResourceCard from './resource-card';
import { Search, BrainCircuit, ShieldAlert, BedDouble, Globe } from 'lucide-react';

const categories: ResourceCategory[] = ['General', 'Stress', 'Anxiety', 'Sleep'];
const languages: ResourceLanguage[] = ['English', 'Hindi', 'Bengali'];

const categoryIcons: Record<ResourceCategory, React.ReactNode> = {
  General: <Globe className="w-4 h-4 mr-2" />,
  Stress: <BrainCircuit className="w-4 h-4 mr-2" />,
  Anxiety: <ShieldAlert className="w-4 h-4 mr-2" />,
  Sleep: <BedDouble className="w-4 h-4 mr-2" />,
};

export default function ResourceHub({ resources }: { resources: EnrichedResource[] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ResourceCategory | 'All'>('All');
  const [selectedLanguage, setSelectedLanguage] = useState<ResourceLanguage>('English');

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [searchTerm]);

  const filteredResources = useMemo(() => {
    return resources.filter(resource => {
      const matchesLanguage = resource.language === selectedLanguage;
      const matchesCategory = selectedCategory === 'All' || resource.category === selectedCategory;
      const matchesSearch = debouncedSearchTerm.trim() === '' ||
        resource.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        resource.description.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
      
      return matchesLanguage && matchesCategory && matchesSearch;
    });
  }, [resources, debouncedSearchTerm, selectedCategory, selectedLanguage]);

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8 space-y-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold font-headline text-primary-foreground tracking-tight">Resource Hub</h1>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
            Find articles, videos, and audio to support your mental well-being.
          </p>
        </div>
        
        <div className="max-w-md mx-auto relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search resources..."
            className="pl-10 text-base"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search resources"
          />
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-primary-foreground">Language:</p>
            {languages.map(lang => (
              <Button
                key={lang}
                variant={selectedLanguage === lang ? 'default' : 'outline'}
                onClick={() => setSelectedLanguage(lang)}
                className="rounded-full"
              >
                {lang}
              </Button>
            ))}
          </div>
        </div>
      </div>
      
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        <Button
            variant={selectedCategory === 'All' ? 'secondary' : 'ghost'}
            onClick={() => setSelectedCategory('All')}
            className="rounded-full"
          >
            All
        </Button>
        {categories.map(category => (
          <Button
            key={category}
            variant={selectedCategory === category ? 'secondary' : 'ghost'}
            onClick={() => setSelectedCategory(category)}
            className="rounded-full flex items-center"
          >
            {categoryIcons[category]}
            {category}
          </Button>
        ))}
      </div>

      {filteredResources.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredResources.map(resource => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-lg text-muted-foreground">No resources found. Try adjusting your filters.</p>
        </div>
      )}
    </div>
  );
}
