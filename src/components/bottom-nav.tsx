
'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';
import { useUser } from '@/firebase';
import { usePathname } from 'next/navigation';
import { useTranslation } from '@/context/i18n-context';

type NavItem = {
  href: string;
  labelKey: string;
  icon: ReactNode;
};

interface BottomNavProps {
  items: NavItem[];
}

export function BottomNav({ items }: BottomNavProps) {
  const { user } = useUser();
  const { t } = useTranslation();
  const isLoggedIn = !!user;
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-10 block border-t bg-card/80 backdrop-blur-sm">
      <div className="mx-auto grid max-w-md items-center justify-around pt-4 pb-4 grid-cols-3">
        {items.map((item) => {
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
                    "absolute -translate-y-16 flex size-20 flex-col items-center justify-center gap-0 rounded-full border bg-background pb-1 shadow-lg transition-all",
                    isActive ? "text-primary border-primary/50" : "text-muted-foreground hover:text-foreground border-border"
                  )}
                >
                  <div className="flex items-center justify-center h-8 [&>svg]:size-8">{item.icon}</div>
                  <span className="text-xs font-medium">
                    {t(item.labelKey)}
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
              <span className="text-xs">{t(item.labelKey)}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
