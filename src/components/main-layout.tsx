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
    label: '',
    icon: (
      <svg
        viewBox="0 0 88 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="size-20"
      >
        <g filter="url(#filter0_d_1_1234)">
          <circle cx="44" cy="40" r="36" fill="hsl(var(--background))" />
          <circle
            cx="44"
            cy="40"
            r="35.5"
            stroke="hsl(var(--border))"
            strokeOpacity="0.5"
          />
        </g>
        <path
          d="M44 84C66.0914 84 84 66.0914 84 44C84 21.9086 66.0914 4 44 4C21.9086 4 4 21.9086 4 44C4 51.5224 6.34798 58.4235 10.158 64.0191C10.6358 64.7335 10.7963 65.5999 10.6121 66.4389L8.13674 78.0772C7.55018 80.8931 10.1069 83.4498 12.9228 82.8633L24.5611 80.3879C25.4001 80.2037 26.2665 80.3642 26.9809 80.842C31.5765 83.652 37.4776 85.5 44 85.5"
          transform="translate(0, -5)"
          stroke="hsl(var(--primary))"
          strokeWidth="2"
        >
          <animate
            attributeName="stroke-dasharray"
            from="0 250"
            to="250 0"
            dur="2s"
            repeatCount="1"
          />
        </path>
        <text
          x="44"
          y="38"
          textAnchor="middle"
          dy=".3em"
          fill="hsl(var(--primary))"
          fontSize="18"
          fontFamily="inherit"
          fontWeight="bold"
        >
          Chat
        </text>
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
