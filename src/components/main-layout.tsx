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
  {
    href: '/',
    label: 'Chat',
    icon: (
      <svg
        viewBox="0 0 88 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="size-24"
      >
        <g filter="url(#filter0_d_1_1234)">
          <circle cx="44" cy="40" r="36" fill="hsl(var(--background))" />
          <circle
            cx="44"
            cy="40"
            r="35.5"
            stroke="hsl(var(--primary))"
            strokeOpacity="0.5"
          />
        </g>
        <path
          d="M44 51.5C37.0964 51.5 31.5 45.9036 31.5 39C31.5 32.0964 37.0964 26.5 44 26.5C50.9036 26.5 56.5 32.0964 56.5 39C56.5 41.933 55.4325 44.5822 53.7502 46.5963L44 51.5Z"
          stroke="hsl(var(--primary))"
          strokeWidth="3"
        />
        <defs>
          <filter
            id="filter0_d_1_1234"
            x="0"
            y="0"
            width="88"
            height="88"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feOffset dy="4" />
            <feGaussianBlur stdDeviation="4" />
            <feComposite in2="hardAlpha" operator="out" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
            />
            <feBlend
              mode="normal"
              in2="BackgroundImageFix"
              result="effect1_dropShadow_1_1234"
            />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="effect1_dropShadow_1_1234"
              result="shape"
            />
          </filter>
        </defs>
      </svg>
    ),
  },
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
