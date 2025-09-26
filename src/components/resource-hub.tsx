'use client';

import { useState, useMemo, useEffect } from 'react';
import type { EnrichedResource, ResourceCategory, ResourceLanguage } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import ResourceCard from './resource-card';
import { Search, BrainCircuit, ShieldAlert, BedDouble, Globe, Languages } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const categories: ResourceCategory[] = ['General', 'Stress', 'Anxiety', 'Sleep'];
const languages: ResourceLanguage[] = ['English', 'Hindi', 'Bengali', 'Kashmiri'];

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
    <div className="bg-background">
      <div className="container mx-auto py-12 px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold font-headline tracking-tight">Find Your Path to Wellness</h2>
          <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore our curated collection of articles, videos, and audio exercises designed to support your mental well-being.
          </p>
        </div>
        
        <div className="mb-8 p-4 bg-muted/50 rounded-lg flex flex-col md:flex-row items-center gap-4">
          <div className="w-full md:flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by title or keyword..."
              className="pl-10 text-base h-12"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search resources"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-12 w-full md:w-auto">
                <Languages className="mr-2 h-4 w-4" />
                {selectedLanguage}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>Select Language</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup value={selectedLanguage} onValueChange={(value) => setSelectedLanguage(value as ResourceLanguage)}>
                {languages.map(lang => (
                   <DropdownMenuRadioItem key={lang} value={lang}>{lang}</DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <Button
              variant={selectedCategory === 'All' ? 'default' : 'outline'}
              onClick={() => setSelectedCategory('All')}
              className="rounded-full"
              size="sm"
            >
              All Topics
          </Button>
          {categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category)}
              className="rounded-full flex items-center"
              size="sm"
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
          <div className="text-center py-16 bg-card rounded-lg">
            <p className="text-xl font-semibold text-foreground">No resources found</p>
            <p className="text-muted-foreground mt-2">Try adjusting your search or filter settings.</p>
          </div>
        )}
      </div>
    </div>
  );
}
