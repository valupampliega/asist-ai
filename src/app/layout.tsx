import type { Metadata } from 'next';
import './globals.css';
import { MainLayout } from '@/components/main-layout';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { BottomNav } from '@/components/bottom-nav';
import { BookOpen, Gamepad2, MessageCircle, User } from 'lucide-react';

export const metadata: Metadata = {
  title: 'AsistAI',
  description: 'Tu guía impulsada por IA para situaciones de emergencia.',
  manifest: '/manifest.webmanifest',
  icon: '/logo.png',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navItems = [
    { href: '/learn', label: 'Aprender', icon: <BookOpen /> },
    { href: '/quiz', label: 'Gamificación', icon: <Gamepad2 /> },
  ];

  const centerNavItem = {
    href: '/',
    label: 'Chat',
    icon: <MessageCircle />,
  };
  
  // The profile item is added for completeness, though not directly on the main bar.
  const profileItem = { href: '/profile', label: 'Perfil', icon: <User /> };

  const bottomNavItems = [navItems[0], centerNavItem, navItems[1]];
  
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#E5484D" />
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
      <body
        className={cn(
          'min-h-screen bg-background font-body antialiased',
        )}
      >
        <FirebaseClientProvider>
            <MainLayout>
              {children}
            </MainLayout>
            <BottomNav items={bottomNavItems} />
        </FirebaseClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
