'use client';

import Link from 'next/link';
import {
  Award,
  CheckCircle,
  School,
  AlertTriangle,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useUser } from '@/firebase';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const progressItems = {
  main: [
    { title: 'Tutorial Interactivo', completed: true },
    { title: 'Mapa de Juegos', completed: true },
  ],
  scenarios: [
    { title: 'Desafío: Desmayo', completed: true },
    { title: 'Desafío: Atragantamiento', completed: true },
    { title: 'Desafío: Convulsiones', completed: true },
    { title: 'Desafío: RCP', completed: true },
  ],
};

function ProgressItem({
  title,
  completed,
}: {
  title: string;
  completed: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <CheckCircle
        className={`size-6 ${
          completed ? 'text-green-500' : 'text-muted-foreground'
        }`}
      />
      <span
        className={`font-medium text-sm ${
          completed ? 'text-foreground' : 'text-muted-foreground'
        }`}
      >
        {title}
      </span>
    </div>
  );
}

function LoggedOutBanner() {
  return (
    <Alert className="bg-yellow-50 border-yellow-200 text-yellow-800 dark:bg-yellow-950 dark:border-yellow-800 dark:text-yellow-200 mb-8">
      <AlertTriangle className="size-5 text-yellow-500" />
      <AlertTitle className="font-bold">
        ¡Regístrate para guardar tu progreso!
      </AlertTitle>
      <AlertDescription className="text-yellow-700 dark:text-yellow-300 text-sm">
        Estás jugando como invitado.{' '}
        <Link href="/login" className="font-semibold underline hover:text-yellow-900 dark:hover:text-yellow-100">
          Crea una cuenta
        </Link>{' '}
        o{' '}
        <Link href="/login" className="font-semibold underline hover:text-yellow-900 dark:hover:text-yellow-100">
          inicia sesión
        </Link>{' '}
        para guardar tu avance y desbloquear todos los desafíos.
      </AlertDescription>
    </Alert>
  );
}

export function QuizInterface() {
  const { user, isUserLoading } = useUser();

  if (isUserLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  const totalItems =
    progressItems.main.length + progressItems.scenarios.length;
  const completedItems = user
    ? progressItems.main.filter((i) => i.completed).length +
      progressItems.scenarios.filter((i) => i.completed).length
    : 0;
  const progressPercentage = (completedItems / totalItems) * 100;

  return (
    <div className="space-y-8">
      {!user && <LoggedOutBanner />}

      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Award className="size-8 text-primary" />
            <CardTitle className="text-2xl">Tu Progreso</CardTitle>
          </div>
          <CardDescription>
            Completa todas las lecciones y quizzes para convertirte en un
            experto.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <div className="mb-2 flex justify-between font-medium text-sm">
              <span>Progreso General</span>
              <span>
                {completedItems}/{totalItems}
              </span>
            </div>
            <Progress value={progressPercentage} />
          </div>
          <div className="space-y-4">
            {progressItems.main.map((item) => (
              <ProgressItem key={item.title} {...item} completed={!!user && item.completed}/>
            ))}
            <div>
              <h4 className="mt-6 mb-3 font-semibold text-lg">
                Desafíos de Escenario
              </h4>
              <div className="space-y-4">
                {progressItems.scenarios.map((item) => (
                  <ProgressItem key={item.title} {...item} completed={!!user && item.completed} />
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <School className="size-6 text-primary" />
          <h3 className="font-headline text-xl font-bold">
            Lecciones Interactivas
          </h3>
        </div>
        <Card className="shadow-lg">
          <CardContent className="p-4">
            <Button
              variant="ghost"
              className="w-full justify-between h-auto p-2"
            >
              <div className="flex items-center gap-4 text-left">
                <div className="bg-green-100 rounded-full p-2">
                  <CheckCircle className="size-6 text-green-600" />
                </div>
                <div>
                  <p className="font-bold text-sm">Tutorial Interactivo</p>
                  <p className="text-sm text-muted-foreground">
                    Aprende lo básico de una manera interactiva.
                  </p>
                </div>
              </div>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
