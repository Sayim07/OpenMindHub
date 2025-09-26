import { Button } from '@/components/ui/button';
import { LayoutDashboard, Book, Users, MessageSquare, BarChart2 } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboardPage() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold font-headline mb-6 flex items-center gap-2">
        <LayoutDashboard className="h-8 w-8" />
        Admin Dashboard
      </h1>
      <p className="text-muted-foreground mb-8">
        Welcome, Admin. Here you can manage the content and users of the MindScreen platform.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Manage Resources"
          description="Add, edit, or delete articles, videos, and audio resources."
          icon={<Book />}
          href="/admin/resources"
          comingSoon
        />
        <DashboardCard
          title="Manage Counselors"
          description="Update contact information for professional counselors."
          icon={<Users />}
          href="/admin/counselors"
          comingSoon
        />
        <DashboardCard
          title="Manage Peer Support"
          description="Approve and manage peer support member accounts."
          icon={<Users />}
          href="/admin/peers"
          comingSoon
        />
        <DashboardCard
          title="Moderate Forum"
          description="Review and moderate posts in the peer support forum."
          icon={<MessageSquare />}
          href="/admin/forum"
          comingSoon
        />
         <DashboardCard
          title="View Analytics"
          description="See anonymous usage trends and platform statistics."
          icon={<BarChart2 />}
          href="/admin/analytics"
          comingSoon
        />
      </div>
    </div>
  );
}


function DashboardCard({ title, description, icon, href, comingSoon = false }: { title: string; description: string; icon: React.ReactNode; href: string; comingSoon?: boolean }) {
  return (
    <div className="bg-card p-6 rounded-lg border shadow-sm flex flex-col">
      <div className="flex items-center gap-4 mb-4">
        <div className="bg-primary/10 text-primary p-3 rounded-full">
          {icon}
        </div>
        <h2 className="text-xl font-bold font-headline">{title}</h2>
      </div>
      <p className="text-muted-foreground mb-6 flex-grow">
        {description}
      </p>
      <Button asChild variant={comingSoon ? 'outline' : 'default'} disabled={comingSoon}>
        <Link href={href}>
            {comingSoon ? 'Coming Soon' : 'Manage'}
        </Link>
      </Button>
    </div>
  );
}