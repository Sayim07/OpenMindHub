
'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {Link} from '@/navigation';
import { ArrowLeft } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

type ResourceType = "Text" | "Video" | "Audio";

export default function NewResourcePage() {
  const [resourceType, setResourceType] = useState<ResourceType | ''>('');

  return (
    <div className="p-6">
        <div className="mb-4">
          <Button variant="ghost" asChild>
            <Link href="/admin/resources">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Resources
            </Link>
          </Button>
        </div>
      <Card>
        <CardHeader>
          <CardTitle>Add New Resource</CardTitle>
          <CardDescription>
            Fill out the form below to add a new resource to the hub.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" placeholder="e.g. Mindful Breathing Exercise" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="A short summary of the resource." />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select>
                        <SelectTrigger id="category">
                        <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="Stress">Stress</SelectItem>
                        <SelectItem value="Anxiety">Anxiety</SelectItem>
                        <SelectItem value="Sleep">Sleep</SelectItem>
                        <SelectItem value="General">General</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="spacey-y-2">
                    <Label htmlFor="language">Language</Label>
                    <Select>
                        <SelectTrigger id="language">
                        <SelectValue placeholder="Select a language" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="hi">Hindi</SelectItem>
                        <SelectItem value="bn">Bengali</SelectItem>
                        <SelectItem value="ks">Kashmiri</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="type">Resource Type</Label>
                    <Select onValueChange={(value: ResourceType) => setResourceType(value)}>
                        <SelectTrigger id="type">
                        <SelectValue placeholder="Select a type" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="Text">Text</SelectItem>
                        <SelectItem value="Video">Video</SelectItem>
                        <SelectItem value="Audio">Audio</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            
            {(resourceType === 'Video' || resourceType === 'Audio') && (
              <div className="space-y-2">
                <Label htmlFor="contentUrl">Content URL</Label>
                <Input id="contentUrl" placeholder={resourceType === 'Video' ? "e.g. https://www.youtube.com/embed/..." : "e.g. https://..."}/>
                <p className="text-xs text-muted-foreground">
                    {resourceType === 'Video' ? 'For YouTube, please use the embed URL.' : 'Provide the direct link to the audio file.'}
                </p>
              </div>
            )}
             {resourceType === 'Text' && (
              <div className="space-y-2">
                <Label htmlFor="content">Content</Label>
                <Textarea id="content" placeholder="Write the full text content here." rows={10} />
              </div>
            )}
            
            <div className="flex justify-end">
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button>Add Resource</Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Feature Coming Soon</AlertDialogTitle>
                      <AlertDialogDescription>
                        The ability to add new resources is under development. This feature will be available shortly.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogAction>OK</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
