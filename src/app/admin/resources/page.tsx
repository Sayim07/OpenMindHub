
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle } from 'lucide-react';

export default function ManageResourcesPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manage Resources</h1>
          <p className="text-muted-foreground">
            Add, edit, or delete wellness resources.
          </p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Resource
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Existing Resources</CardTitle>
          <CardDescription>
            A list of all current articles, videos, and audios.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Resource management interface will be here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
