
'use client';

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
import Link from 'next/link';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
        <Sidebar>
            <SidebarContent className="p-2">
            <SidebarMenu>
                <SidebarMenuItem>
                  <Link href="/admin">
                    <SidebarMenuButton tooltip="Dashboard">
                        <Home />
                        <span>Dashboard</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <Link href="/admin/resources">
                    <SidebarMenuButton tooltip="Resources">
                        <Book />
                        <span>Resources</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <Link href="/admin/counselors">
                    <SidebarMenuButton tooltip="Counselors">
                        <Users />
                        <span>Counselors</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <Link href="/admin/peers">
                    <SidebarMenuButton tooltip="Peer Support">
                        <Users />
                        <span>Peer Support</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                   <Link href="/admin/forum">
                    <SidebarMenuButton tooltip="Forum">
                        <MessageSquare />
                        <span>Forum</span>
                    </SidebarMenuButton>
                   </Link>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                   <Link href="/admin/analytics">
                    <SidebarMenuButton tooltip="Analytics">
                        <BarChart2 />
                        <span>Analytics</span>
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
