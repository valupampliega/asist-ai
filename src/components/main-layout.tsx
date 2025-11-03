'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from '@/components/ui/sidebar';
import {
  MessageCircle,
  BookOpen,
  Award,
  User,
} from 'lucide-react';
import { AppLogo } from '@/components/app-logo';
import { BottomNav } from '@/components/bottom-nav';

const navItems = [
  { href: '/', label: 'Chat', icon: <MessageCircle /> },
  { href: '/learn', label: 'Aprender', icon: <BookOpen /> },
  { href: '/quiz', label: 'Prueba', icon: <Award /> },
  { href: '/profile', label: 'Perfil', icon: <User /> },
];

export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-sidebar-foreground transition-colors hover:text-sidebar-accent-foreground"
          >
            <AppLogo className="size-8" />
            <span className="font-headline text-xl font-semibold">AsistAI</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <Link href={item.href}>
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="flex h-dvh flex-col">
          <main className="flex-1 overflow-y-auto">{children}</main>
          <BottomNav items={navItems} />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
