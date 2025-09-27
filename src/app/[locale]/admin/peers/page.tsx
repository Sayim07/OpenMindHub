
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const samplePeers = [
  {
    id: 'peer1',
    name: 'Alex Johnson',
    email: 'alex.j@university.edu',
    joinDate: '2023-10-15',
    status: 'Active',
  },
  {
    id: 'peer2',
    name: 'Maria Garcia',
    email: 'maria.g@university.edu',
    joinDate: '2023-11-01',
    status: 'Pending Approval',
  },
  {
    id: 'peer3',
    name: 'Chen Wei',
    email: 'chen.w@university.edu',
    joinDate: '2023-09-20',
    status: 'Active',
  },
];

export default function PeersPage() {
  return (
    <div className="p-6">
      <Card>
        <CardHeader>
          <CardTitle>Manage Peer Supporters</CardTitle>
          <CardDescription>
            Approve, view, or suspend peer supporter accounts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Join Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {samplePeers.map((peer) => (
                <TableRow key={peer.id}>
                  <TableCell className="font-medium">{peer.name}</TableCell>
                  <TableCell>{peer.email}</TableCell>
                  <TableCell>{peer.joinDate}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        peer.status === 'Active'
                          ? 'secondary'
                          : peer.status === 'Pending Approval'
                          ? 'default'
                          : 'destructive'
                      }
                      className={
                        peer.status === 'Pending Approval'
                          ? 'bg-amber-500 text-white'
                          : ''
                      }
                    >
                      {peer.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        {peer.status === 'Pending Approval' && (
                          <DropdownMenuItem>Approve</DropdownMenuItem>
                        )}
                        <DropdownMenuItem>View Profile</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Suspend
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
