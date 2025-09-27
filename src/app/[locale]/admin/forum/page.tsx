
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
import { useTranslations } from 'next-intl';

const samplePosts = [
  {
    id: 'post1',
    author: 'Student123',
    content: "I'm feeling really overwhelmed with final exams. Any tips for managing stress?",
    timestamp: '2 hours ago',
    status: 'Pending Review',
  },
  {
    id: 'post2',
    author: 'AnonymousUser',
    content: "Just wanted to share that the mindful breathing exercise really helped me today. Feeling much calmer now.",
    timestamp: '1 day ago',
    status: 'Approved',
  },
  {
    id: 'post3',
    author: 'NewStudent',
    content: "Is anyone else having trouble sleeping? I can't seem to switch my brain off at night.",
    timestamp: '3 days ago',
    status: 'Approved',
  },
];

export default function ForumPage() {
  const t = useTranslations('AdminForumPage');
  return (
    <div className="p-6">
      <Card>
        <CardHeader>
          <CardTitle>{t('title')}</CardTitle>
          <CardDescription>
            {t('description')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('author')}</TableHead>
                <TableHead>{t('postExcerpt')}</TableHead>
                <TableHead>{t('timestamp')}</TableHead>
                <TableHead>{t('status')}</TableHead>
                <TableHead>
                  <span className="sr-only">{t('actions')}</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {samplePosts.map((post) => (
                <TableRow key={post.id}>
                  <TableCell className="font-medium">{post.author}</TableCell>
                  <TableCell className="max-w-sm truncate">
                    {post.content}
                  </TableCell>
                  <TableCell>{post.timestamp}</TableCell>
                  <TableCell>
                    <Badge variant={post.status === 'Approved' ? 'secondary' : 'default'}>
                      {post.status === 'Approved' ? t('approved') : t('pendingReview')}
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
                        <DropdownMenuLabel>{t('actions')}</DropdownMenuLabel>
                        <DropdownMenuItem>{t('approve')}</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          {t('delete')}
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
