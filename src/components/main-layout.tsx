'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  MessageCircle,
  BookOpen,
  Gamepad2,
  LogIn,
  User,
} from 'lucide-react';
import { AppLogo } from '@/components/app-logo';
import { BottomNav } from '@/components/bottom-nav';
import { Button } from './ui/button';

const navItems = [
  { href: '/learn', label: 'Aprender', icon: <BookOpen /> },
  { href: '/', label: 'Chat', icon: (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-8">
      <path d="M16 28C23.732 28 30 21.732 30 14C30 6.26801 23.732 0 16 0C8.26801 0 2 6.26801 2 14C2 16.9373 3.01633 19.6053 4.71358 21.7136C4.94582 22.0188 5.02638 22.426 4.93188 22.8123L4.01322 26.9868C3.76634 28.1408 4.85918 29.2337 6.01322 28.9868L10.1877 28.0681C10.574 27.9736 10.9812 28.0542 11.2864 28.2864C12.8719 29.3512 14.3947 30 16 30Z" fill="currentColor" fillOpacity="0.1"/>
      <path d="M16 28C23.732 28 30 21.732 30 14C30 6.26801 23.732 0 16 0C8.26801 0 2 6.26801 2 14C2 16.9373 3.01633 19.6053 4.71358 21.7136C4.94582 22.0188 5.02638 22.426 4.93188 22.8123L4.01322 26.9868C3.76634 28.1408 4.85918 29.2337 6.01322 28.9868L10.1877 28.0681C10.574 27.9736 10.9812 28.0542 11.2864 28.2864C12.8719 29.3512 14.3947 30 16 30Z" stroke="currentColor" strokeWidth="2"/>
    </svg>
  ) },
  { href: '/quiz', label: 'Gamificación', icon: <Gamepad2 /> },
];

export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoggedIn = false; //TODO: Replace with real auth state

  return (
    <div className="flex h-dvh flex-col bg-background">
      <header className="sticky top-0 z-20 w-full border-b bg-background/95 p-4 backdrop-blur-sm shadow-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-foreground transition-colors hover:text-primary"
          >
            <AppLogo className="size-8" />
            <span className="font-headline text-xl font-semibold">AsistAI</span>
          </Link>
          <Button variant="ghost" asChild>
            <Link href="/profile">
              {isLoggedIn ? (
                <User />
              ) : (
                <>
                  <LogIn className="mr-2" />
                  Iniciar Sesión
                </>
              )}
            </Link>
          </Button>
        </div>
      </header>
      <main className="flex-1 overflow-y-auto">{children}</main>
      <div className="md:hidden">
        <BottomNav items={navItems} pathname={pathname} />
      </div>
    </div>
  );
}
