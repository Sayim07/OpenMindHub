
import Header from '@/components/layout/header';
import {
  Sidebar,
  SidebarProvider,
  SidebarInset,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Home, Book, Users, MessageSquare, BarChart2 } from 'lucide-react';
import {Link} from '@/navigation';
import {useTranslations} from 'next-intl';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = useTranslations('AdminLayout');

  return (
    <SidebarProvider>
        <Sidebar>
            <SidebarContent className="p-2">
            <SidebarMenu>
                <SidebarMenuItem>
                  <Link href="/admin">
                    <SidebarMenuButton tooltip={t('dashboardTooltip')}>
                        <Home />
                        <span>{t('dashboard')}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <Link href="/admin/resources">
                    <SidebarMenuButton tooltip={t('resourcesTooltip')}>
                        <Book />
                        <span>{t('resources')}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <Link href="/admin/counselors">
                    <SidebarMenuButton tooltip={t('counselorsTooltip')}>
                        <Users />
                        <span>{t('counselors')}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <Link href="/admin/peers">
                    <SidebarMenuButton tooltip={t('peerSupportTooltip')}>
                        <Users />
                        <span>{t('peerSupport')}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                   <Link href="/admin/forum">
                    <SidebarMenuButton tooltip={t('forumTooltip')}>
                        <MessageSquare />
                        <span>{t('forum')}</span>
                    </SidebarMenuButton>
                   </Link>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                   <Link href="/admin/analytics">
                    <SidebarMenuButton tooltip={t('analyticsTooltip')}>
                        <BarChart2 />
                        <span>{t('analytics')}</span>
                    </SidebarMenuButton>
                   </Link>
                </SidebarMenuItem>
            </SidebarMenu>
            </SidebarContent>
        </Sidebar>

        <SidebarInset>
            <Header />
            <main className="flex-1">
                {children}
            </main>
        </SidebarInset>
    </SidebarProvider>
  );
}
