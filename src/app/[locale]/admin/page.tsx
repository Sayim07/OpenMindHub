
import { Button } from '@/components/ui/button';
import { LayoutDashboard, Book, Users, MessageSquare, BarChart2 } from 'lucide-react';
import {Link} from '@/navigation';
import {useTranslations} from 'next-intl';

export default function AdminDashboardPage() {
  const t = useTranslations('AdminDashboardPage');

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold font-headline mb-6 flex items-center gap-2">
        <LayoutDashboard className="h-8 w-8" />
        {t('title')}
      </h1>
      <p className="text-muted-foreground mb-8">
        {t('welcome')}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title={t('manageResourcesTitle')}
          description={t('manageResourcesDescription')}
          icon={<Book />}
          href="/admin/resources"
        />
        <DashboardCard
          title={t('manageCounselorsTitle')}
          description={t('manageCounselorsDescription')}
          icon={<Users />}
          href="/admin/counselors"
        />
        <DashboardCard
          title={t('managePeerSupportTitle')}
          description={t('managePeerSupportDescription')}
          icon={<Users />}
          href="/admin/peers"
        />
        <DashboardCard
          title={t('moderateForumTitle')}
          description={t('moderateForumDescription')}
          icon={<MessageSquare />}
          href="/admin/forum"
        />
         <DashboardCard
          title={t('viewAnalyticsTitle')}
          description={t('viewAnalyticsDescription')}
          icon={<BarChart2 />}
          href="/admin/analytics"
        />
      </div>
    </div>
  );
}


function DashboardCard({ title, description, icon, href, comingSoon = false }: { title: string; description: string; icon: React.ReactNode; href: string; comingSoon?: boolean }) {
  const t = useTranslations('AdminDashboardPage');
  return (
    <div className="bg-card p-6 rounded-lg border shadow-sm flex flex-col transition-shadow hover:shadow-lg">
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
            {comingSoon ? 'Coming Soon' : t('manageButton')}
        </Link>
      </Button>
    </div>
  );
}
