'use client';

import Link from 'next/link';
import { useState } from 'react';
import { QuizInterface } from '@/app/quiz-interface';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { Loader2, Lock } from 'lucide-react';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { InteractiveTutorial } from '@/components/interactive-tutorial';
import { updateUserProgress } from '@/lib/firestore';
import type { UserProgress } from '@/lib/types';
import { doc } from 'firebase/firestore';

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
  const firestore = useFirestore();
  const [showTutorial, setShowTutorial] = useState(false);
  
  const userProgressRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'userProgress', user.uid);
  }, [firestore, user]);

  const { data: userProgress, isLoading: isProgressLoading } = useDoc<UserProgress>(userProgressRef);

  const handleStartTutorial = () => setShowTutorial(true);
  const handleCompleteTutorial = async () => {
    setShowTutorial(false);
    if (user && userProgress && !userProgress.tutorialCompleted) {
      await updateUserProgress(user.uid, { tutorialCompleted: true });
    }
  };

  if (isUserLoading || isProgressLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  if (showTutorial) {
    return <InteractiveTutorial onComplete={handleCompleteTutorial} />;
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
      {user ? (
        <QuizInterface 
          onStartTutorial={handleStartTutorial}
          userProgress={userProgress}
        />
      ) : (
        <LoggedOutContent />
      )}
    </div>
  );
}
