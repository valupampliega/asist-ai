
import type { Metadata } from 'next';
import './globals.css';
import { MainLayout } from '@/components/main-layout';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { BottomNav } from '@/components/bottom-nav';
import { BookOpen, Gamepad2, MessageCircle } from 'lucide-react';
import { FirebaseClientProvider } from '@/firebase';
import { I18nProvider } from '@/context/i18n-context';

export const metadata: Metadata = {
  title: 'AsistAI',
  description: 'Tu guía impulsada por IA para situaciones de emergencia.',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navItems = [
    { href: '/learn', labelKey: 'nav.learn', icon: <BookOpen /> },
    { href: '/quiz', labelKey: 'nav.gamification', icon: <Gamepad2 /> },
  ];

  const centerNavItem = {
    href: '/',
    labelKey: 'nav.chat',
    icon: <MessageCircle />,
  };

  const bottomNavItems = [navItems[0], centerNavItem, navItems[1]];

  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#000000" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black" />
        <meta name="theme-color" content="#F5FBEF" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#05080F" media="(prefers-color-scheme: dark)" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('min-h-screen bg-background font-body antialiased')}>
        <I18nProvider>
          <FirebaseClientProvider>
            <div className="relative flex min-h-dvh flex-col bg-background">
                <MainLayout>
                  <div className="flex-1 overflow-y-auto no-scrollbar pb-24 pt-20">
                    {children}
                  </div>
                </MainLayout>
              <BottomNav items={bottomNavItems} />
            </div>
          </FirebaseClientProvider>
        </I18nProvider>
        <Toaster />
      </body>
    </html>
  );
}
