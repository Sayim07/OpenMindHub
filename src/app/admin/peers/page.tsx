
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle } from 'lucide-react';

export default function ManagePeersPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manage Peer Supporters</h1>
          <p className="text-muted-foreground">
            Add, edit, or remove peer support members.
          </p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Peer
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Peer Support List</CardTitle>
          <CardDescription>
            A list of all active peer supporters.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Peer support management interface will be here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
