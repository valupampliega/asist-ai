'use client';

import Link from 'next/link';
import { QuizInterface } from '@/app/quiz-interface';
import { useUser } from '@/firebase';
import { Loader2, Lock } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

function LoggedOutContent() {
  return (
    <Card className="shadow-lg border-destructive/20 bg-destructive/5">
      <CardContent className="p-8 text-center">
        <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-destructive/10">
          <Lock className="size-8 text-destructive" />
        </div>
        <h2 className="text-xl font-bold">Contenido Bloqueado</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Para acceder a nuestras lecciones interactivas y juegos, por favor{' '}
          <Link href="/login" className="text-primary hover:underline">
            crea una cuenta
          </Link>{' '}
          o{' '}
          <Link href="/login" className="text-primary hover:underline">
            inicia sesión
          </Link>
          .
        </p>
      </CardContent>
    </Card>
  );
}

export default function GamificationPage() {
  const { user, isUserLoading } = useUser();

  if (isUserLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl p-4 md:p-8">
      <header className="mb-8 text-left">
        <h1 className="font-headline text-2xl font-bold tracking-tight">
          Gamificación
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          ¡Aprende jugando! Pon a prueba tus conocimientos con estos quizzes y
          desafíos.
        </p>
      </header>
      {user ? <QuizInterface /> : <LoggedOutContent />}
    </div>
  );
}