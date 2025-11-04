'use client';

import React from 'react';
import { Award, School, CheckCircle, Circle, Lock, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { scenarios, quizTopics } from '@/lib/data';
import { InteractiveLessonCard } from '@/components/interactive-lesson-card';
import { AppQuickGuide } from '@/components/app-quick-guide';
import type { UserProgress, Scenario, QuizTopic } from '@/lib/types';
import { cn } from '@/lib/utils';

interface QuizInterfaceProps {
  onStartTutorial: () => void;
  onStartScenario: (scenario: Scenario) => void;
  onStartQuiz: (topic: QuizTopic) => void;
  userProgress: UserProgress | null;
}

interface ChecklistItemProps {
  label: string;
  isCompleted: boolean;
  className?: string;
}

const ChecklistItem = ({
  label,
  isCompleted,
  className,
}: ChecklistItemProps) => (
  <div className={cn('flex items-center gap-3', className)}>
    {isCompleted ? (
      <CheckCircle className="size-6 text-green-500" />
    ) : (
      <Circle className="size-6 text-muted-foreground/30" />
    )}
    <span
      className={cn(
        'text-sm',
        isCompleted ? 'text-foreground' : 'text-muted-foreground'
      )}
    >
      {label}
    </span>
  </div>
);

export function QuizInterface({
  onStartTutorial,
  onStartScenario,
  onStartQuiz,
  userProgress,
}: QuizInterfaceProps) {
  const tutorialCompleted = userProgress?.tutorialCompleted || false;
  const completedScenarios = userProgress?.completedScenarioTopics || [];
  const quizScores = userProgress?.quizScores || {};

  const totalActivities = 1 + scenarios.length; // Tutorial + all scenarios
  const completedActivities =
    (tutorialCompleted ? 1 : 0) + completedScenarios.length;
  const progressPercentage =
    totalActivities > 0 ? (completedActivities / totalActivities) * 100 : 0;

  const isScenarioLocked = (scenarioId: string, index: number) => {
    if (index === 0) return false; // The first scenario is always unlocked
    const previousScenario = scenarios[index - 1];
    return !completedScenarios.includes(previousScenario.id);
  };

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
          <div className="space-y-4 pt-4">
            <ChecklistItem
              label="Tutorial Interactivo"
              isCompleted={tutorialCompleted}
            />

            <h4 className="font-bold text-sm pt-4">Desafíos de Escenario</h4>
            <div className="pl-4 space-y-4">
              {scenarios.map((scenario) => (
                <ChecklistItem
                  key={scenario.id}
                  label={`Desafío: ${scenario.title}`}
                  isCompleted={completedScenarios.includes(scenario.id)}
                />
              ))}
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div onClick={onStartTutorial}>
            <InteractiveLessonCard
              title="Tutorial Interactivo"
              description="Aprende a usar el asistente de IA en una simulación de chat."
              icon={<Award className="text-primary" />}
              isCompleted={tutorialCompleted}
            />
          </div>
          <AppQuickGuide />
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Award className="size-6 text-primary" />
          <h3 className="font-headline text-xl font-bold">
            Quizzes
          </h3>
        </div>
        <div className="space-y-3">
          {quizTopics.map((topic) => (
            <Card key={topic.id} className="shadow-md cursor-pointer hover:bg-muted/50" onClick={() => onStartQuiz(topic)}>
              <CardContent className="p-4 flex items-center justify-between">
                <span className="font-medium">{topic.title}</span>
                <div className="flex items-center gap-2">
                  {quizScores[topic.id] && (
                    <span className="text-sm font-semibold text-primary">
                      {quizScores[topic.id].score}/{quizScores[topic.id].total}
                    </span>
                  )}
                  <ChevronRight className="size-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <School className="size-6 text-primary" />
          <h3 className="font-headline text-xl font-bold">
            Desafíos de Escenario
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {scenarios.map((scenario, index) => {
            const isLocked = isScenarioLocked(scenario.id, index);
            const isCompleted = completedScenarios.includes(scenario.id);
            return (
              <div
                key={scenario.id}
                onClick={!isLocked ? () => onStartScenario(scenario) : undefined}
                className={cn(isLocked && 'cursor-not-allowed')}
              >
                <InteractiveLessonCard
                  title={scenario.title}
                  description={scenario.description}
                  icon={scenario.icon}
                  isCompleted={isCompleted}
                  isLocked={isLocked}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
