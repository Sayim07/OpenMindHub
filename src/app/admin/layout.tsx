import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Header from '@/components/layout/header';
import {
  Sidebar,
  SidebarProvider,
  SidebarInset,
  SidebarRail,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Home, Book, Users, MessageSquare, BarChart2, Settings } from 'lucide-react';
import type { User } from 'firebase/auth';
import firebaseAdmin from '@/lib/firebaseAdmin';

async function getAdminUser() {
  // If firebaseAdmin is not configured, we cannot verify the user server-side.
  // This is a failsafe to prevent access when the backend is not ready.
  if (!firebaseAdmin) {
    return null;
  }
    
  const cookieStore = cookies();
  const userCookie = cookieStore.get('user');
  if (!userCookie) return null;

  try {
    const user = JSON.parse(userCookie.value) as User & { role?: string };
    if (user.role === 'admin') {
      return user;
    }
    return null;
  } catch (error) {
    return null;
  }
}


export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getAdminUser();

  if (!user) {
    redirect('/auth/login');
  }

  return (
    <SidebarProvider>
        <Sidebar>
            <SidebarContent className="p-2">
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton href="/admin" tooltip="Dashboard">
                        <Home />
                        <span>Dashboard</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                    <SidebarMenuButton href="/admin/resources" tooltip="Resources">
                        <Book />
                        <span>Resources</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <SidebarMenuButton href="/admin/counselors" tooltip="Counselors">
                        <Users />
                        <span>Counselors</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                    <SidebarMenuButton href="/admin/peers" tooltip="Peer Support">
                        <Users />
                        <span>Peer Support</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                    <SidebarMenuButton href="/admin/forum" tooltip="Forum">
                        <MessageSquare />
                        <span>Forum</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                    <SidebarMenuButton href="/admin/analytics" tooltip="Analytics">
                        <BarChart2 />
                        <span>Analytics</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
            </SidebarContent>
        </Sidebar>

        <SidebarInset>
            <Header user={user} />
            <main className="flex-1">
                {children}
            </main>
        </SidebarInset>
    </SidebarProvider>
  );
}
