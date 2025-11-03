'use client';

import Link from 'next/link';
import { Award, School, ShieldCheck, Sword, Star } from 'lucide-react';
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
import { games, scenarios, quizTopics } from '@/lib/data';
import { InteractiveLessonCard } from '@/components/interactive-lesson-card';

export function QuizInterface() {
  const { user } = useUser();

  // Mocked progress for now
  const completedScenarios = ['fainting'];
  const completedGames = ['roulette', 'order-steps'];
  const quizScores = { cpr: { score: 4, total: 5 } };

  const totalActivities =
    scenarios.length + games.length + quizTopics.length + 2; // +2 for interactive lessons
  const completedActivities =
    completedScenarios.length +
    completedGames.length +
    Object.keys(quizScores).length +
    1; // Assuming 1 interactive lesson completed
  const progressPercentage = (completedActivities / totalActivities) * 100;

  return (
    <div className="space-y-8">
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
                {completedActivities}/{totalActivities}
              </span>
            </div>
            <Progress value={progressPercentage} />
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InteractiveLessonCard
            title="Tutorial Interactivo"
            description="Aprende a usar el asistente de IA en una simulación de chat."
            icon={<Star className="text-yellow-500" />}
            isCompleted={true}
          />
          <InteractiveLessonCard
            title="Guía Rápida de la App"
            description="Descubre las principales secciones y funciones de AsistAI."
            icon={<ShieldCheck className="text-blue-500" />}
            isCompleted={false}
          />
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Sword className="size-6 text-primary" />
          <h3 className="font-headline text-xl font-bold">
            Juegos Interactivos
          </h3>
        </div>
        <Card className="shadow-lg">
          <CardContent className="p-4">
            <p className="text-muted-foreground text-sm p-4">
              Abre el mapa de juegos para desbloquear minijuegos y ganar puntos.
            </p>
            <Button
              variant="default"
              className="w-full text-sm"
              asChild
            >
              <Link href="/quiz/games">Ir al Mapa de Juegos</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}