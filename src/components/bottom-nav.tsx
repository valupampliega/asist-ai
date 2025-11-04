'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';
import { useUser } from '@/firebase';
import { useEffect, useState } from 'react';

type NavItem = {
  href: string;
  label: string;
  icon: ReactNode;
};

interface BottomNavProps {
  items: NavItem[];
  pathname: string;
}

export function BottomNav({ items, pathname }: BottomNavProps) {
  const { user, isUserLoading } = useUser();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (isUserLoading || !isClient) {
    return null; // Don't render on server or during initial client load
  }

  const isLoggedIn = !isUserLoading && !!user;
  const navGridCols = items.length === 3 ? 'grid-cols-3' : 'grid-cols-4';

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-10 block border-t bg-card/80 backdrop-blur-sm md:hidden h-20">
      <div className={cn("mx-auto grid h-full max-w-md items-center justify-around", navGridCols)}>
        {items.map((item, index) => {
          const isActive = pathname === item.href;
          const isCenterButton = item.href === '/';
          
          let href = item.href;
          if (item.href === '/profile' && !isLoggedIn) {
            href = '/login';
          }

          if (isCenterButton) {
            return (
              <div key={item.href} className="relative flex justify-center">
                 <Link
                  href={href}
                  className={cn(
                    "absolute -translate-y-6 flex size-20 flex-col items-center justify-center gap-1 rounded-full border bg-background shadow-lg transition-all",
                    isActive ? "text-primary border-primary/50" : "text-muted-foreground hover:text-foreground border-transparent"
                  )}
                >
                  <div className="[&>svg]:size-8">{item.icon}</div>
                  <span className="text-xs font-medium">
                    {item.label}
                  </span>
                </Link>
              </div>
            );
          }

          return (
            <Link
              href={href}
              key={item.href}
              className={cn(
                'flex h-full flex-col items-center justify-center gap-1 p-2 text-muted-foreground transition-colors hover:text-foreground',
                isActive && 'text-primary'
              )}
            >
              <div className="[&>svg]:size-6">{item.icon}</div>
              <span className="text-xs">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
