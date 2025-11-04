'use client';

import * as React from 'react';
import Link from 'next/link';
import { LogIn, User, Loader2 } from 'lucide-react';
import { AppLogo } from '@/components/app-logo';
import { Button } from '@/components/ui/button';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import type { UserProfile } from '@/lib/types';

export function MainLayout({ children }: { children: React.ReactNode }) {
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
    userProfile?.profile?.fullName?.split(' ')[0] ||
    user?.displayName?.split(' ')[0] ||
    'Valentina';

  if (isUserLoading || (isLoggedIn && isProfileLoading)) {
    return (
      <div className="flex h-dvh w-full items-center justify-center bg-background">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header
        className="fixed top-0 z-20 w-full border-b bg-background/95 p-4 backdrop-blur-sm shadow-md h-20"
        style={{ height: 'calc(5rem + env(safe-area-inset-top))' }}
      >
        <div
          className="mx-auto flex h-full max-w-4xl items-center justify-between"
          style={{ paddingTop: 'env(safe-area-inset-top)' }}
        >
          <Link
            href="/"
            className="flex items-center gap-2 text-foreground transition-colors hover:text-primary"
          >
            <AppLogo className="size-8" />
            <span className="font-headline text-2xl font-semibold">
              AsistAI
            </span>
          </Link>
          <Button variant="ghost" asChild>
            <Link href={isLoggedIn ? '/profile' : '/login'}>
              {isLoggedIn ? (
                <div className="flex items-center gap-2">
                  <User />
                  <span className="text-sm">{userName}</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <LogIn />
                  <span className="text-sm">Iniciar Sesión</span>
                </div>
              )}
            </Link>
          </Button>
        </div>
      </header>
      <main 
        className="overflow-y-auto no-scrollbar pb-20 md:pb-0"
        style={{ paddingTop: 'calc(5rem + env(safe-area-inset-top))' }}
      >
        {children}
      </main>
    </div>
  );
}
