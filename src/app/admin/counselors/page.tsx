
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle } from 'lucide-react';

export default function ManageCounselorsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manage Counselors</h1>
          <p className="text-muted-foreground">
            Add, edit, or remove professional counselors.
          </p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Counselor
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Counselor List</CardTitle>
          <CardDescription>
            A list of all verified counselors.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Counselor management interface will be here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
