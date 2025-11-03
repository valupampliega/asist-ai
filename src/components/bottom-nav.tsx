'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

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
  return (
    <nav className="sticky bottom-0 z-10 block border-t border-border bg-card/80 backdrop-blur-sm">
      <div className="mx-auto grid h-20 max-w-md grid-cols-3 items-center justify-around">
        {items.map((item) => {
          const isActive = pathname === item.href;
          const isCenterButton = item.href === '/';

          return (
            <Link
              href={item.href}
              key={item.href}
              className={cn(
                'relative flex flex-col items-center justify-center gap-1 p-2 text-muted-foreground transition-colors',
                isCenterButton && '-translate-y-6',
                !isCenterButton && isActive ? 'text-primary' : 'hover:text-foreground'
              )}
            >
              <div
                className={cn(
                  'flex items-center justify-center',
                  isCenterButton
                    ? 'size-20 rounded-full border bg-background shadow-lg'
                    : 'size-12 rounded-full',
                  isCenterButton && isActive && 'border-primary/50'
                )}
              >
                <div
                  className={cn(
                    '[&>svg]:size-6',
                    isCenterButton && '[&>svg]:size-8',
                    isCenterButton && isActive && 'text-primary'
                  )}
                >
                  {item.icon}
                </div>
              </div>
              <span className={cn(
                'text-xs font-medium', 
                isCenterButton ? (isActive ? 'text-primary' : 'text-foreground') : ''
              )}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
