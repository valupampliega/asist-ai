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
        {items.map((item) => (
          <Link
            href={item.href}
            key={item.href}
            className={cn(
              'relative flex flex-col items-center justify-center gap-1 p-2 text-muted-foreground transition-colors',
              item.href === '/' && '-mt-8',
              pathname === item.href ? 'text-primary' : 'hover:text-foreground'
            )}
          >
            <div
              className={cn(
                'flex size-12 items-center justify-center rounded-full',
                item.href === '/' && 'size-16 border-4 border-background bg-primary text-primary-foreground shadow-lg'
              )}
            >
              <div className={cn('size-6 [&>svg]:size-6', item.href === '/' && '[&>svg]:size-8')}>{item.icon}</div>
            </div>
            <span className={cn('text-xs font-medium', item.href === '/' && 'mt-1 text-primary')}>{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
