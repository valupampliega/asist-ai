'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Gamepad2, LogIn, User, Loader2 } from 'lucide-react';
import { AppLogo } from '@/components/app-logo';
import { BottomNav } from '@/components/bottom-nav';
import { Button } from './ui/button';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import type { UserProfile } from '@/lib/types';

const navItems = [
  { href: '/learn', label: 'Aprender', icon: <BookOpen /> },
  { href: '/quiz', label: 'Gamificación', icon: <Gamepad2 /> },
];

const centerNavItem = {
  href: '/',
  label: 'Chat',
  icon: (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  ),
};

export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const userProfileRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'userProgress', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } =
    useDoc<UserProfile>(userProfileRef);

  const isLoggedIn = !isUserLoading && !!user;

  const userName =
    userProfile?.fullName?.split(' ')[0] || user?.displayName?.split(' ')[0] || user?.email?.split('@')[0] || 'Valentina';

  const bottomNavItems = [navItems[0], centerNavItem, navItems[1]];

  if (isUserLoading || (isLoggedIn && isProfileLoading)) {
    return (
      <div className="flex h-dvh w-full items-center justify-center bg-background">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="fixed top-0 z-20 w-full border-b bg-background/95 p-4 backdrop-blur-sm shadow-md h-16">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-foreground transition-colors hover:text-primary"
          >
            <AppLogo className="size-8" />
            <span className="font-headline text-2xl font-semibold">AsistAI</span>
          </Link>
          <Button variant="ghost" asChild>
            <Link href={isLoggedIn ? '/profile' : '/login'}>
              {isLoggedIn ? (
                <>
                  <User className="mr-2" />
                  <span className="text-sm">{userName}</span>
                </>
              ) : (
                <>
                  <LogIn className="mr-2" />
                  <span className="text-sm">Iniciar Sesión</span>
                </>
              )}
            </Link>
          </Button>
        </div>
      </header>
      <main className="overflow-y-auto no-scrollbar pt-16 pb-20 md:pb-0">
        {children}
      </main>
      <div className="md:hidden">
        <BottomNav items={bottomNavItems} pathname={pathname} />
      </div>
    </div>
  );
}
