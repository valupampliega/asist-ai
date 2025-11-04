
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Award, Lock, Circle, CheckCircle } from 'lucide-react';
import type { UserProgress, Scenario, QuizTopic } from '@/lib/types';
import { useTranslation } from '@/context/i18n-context';
import { cn } from '@/lib/utils';

interface ProgressCardProps {
  userProgress: UserProgress;
  scenarios: Scenario[];
  quizTopics: QuizTopic[];
}

export function ProgressCard({ userProgress, scenarios, quizTopics }: ProgressCardProps) {
  const { t, language } = useTranslation();

  const completedTutorial = userProgress.tutorialCompleted ? 1 : 0;
  const completedScenarios = userProgress.completedScenarioTopics.length;
  const completedQuizzes = Object.keys(userProgress.quizScores).length;

  const totalItems = 1 + scenarios.length + quizTopics.length; // Tutorial + Scenarios + Quizzes
  const completedItems = completedTutorial + completedScenarios + completedQuizzes;

  const progressPercentage = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;

  return (
    <Card className="shadow-lg mb-8">
      <CardHeader>
        <div className="flex items-center gap-3">
          <Award className="size-6 text-primary" />
          <CardTitle className="text-xl font-bold">{t('gamification.progressTitle')}</CardTitle>
        </div>
        <CardDescription>{t('gamification.progressDescription')}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">{t('gamification.generalProgress')}</span>
            <span className="text-sm font-bold">{completedItems} / {totalItems}</span>
          </div>
          <Progress value={progressPercentage} />
        </div>
        <div className="mt-6 space-y-3">
          <ProgressItem
            label={t('gamification.tutorialTitle')}
            isCompleted={userProgress.tutorialCompleted}
          />
           <ProgressItem
            label={t('gamification.gameMap.title')}
            isCompleted={false}
            isLocked={true}
          />
          
          <div className="pt-2">
            <h4 className="font-bold text-sm mb-2">{t('gamification.scenarioChallenges')}</h4>
            <div className="pl-4 space-y-2">
                {scenarios.map(scenario => (
                    <ProgressItem
                        key={scenario.id}
                        label={`${t('gamification.scenarioTitle')}: ${scenario.title[language]}`}
                        isCompleted={userProgress.completedScenarioTopics.includes(scenario.id)}
                        isLocked={false}
                    />
                ))}
            </div>
          </div>
          <div className="pt-2">
            <h4 className="font-bold text-sm mb-2">{t('gamification.quizzes')}</h4>
            <div className="pl-4 space-y-2">
                {quizTopics.map(topic => (
                     <ProgressItem
                     key={topic.id}
                     label={topic.title[language]}
                     isCompleted={!!userProgress.quizScores[topic.id]}
                     isLocked={false}
                 />
                ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}


const ProgressItem = ({ label, isCompleted, isLocked = false }: { label: string, isCompleted: boolean, isLocked?: boolean }) => {
    let Icon = Circle;
    if(isLocked) Icon = Lock;
    if(isCompleted) Icon = CheckCircle;

    return (
        <div className={cn("flex items-center gap-3 text-sm", isCompleted ? 'text-foreground' : 'text-muted-foreground')}>
            <Icon className={cn("size-4 flex-shrink-0", isCompleted && !isLocked && "text-primary")} />
            <span className={cn(isCompleted && "font-semibold")}>{label}</span>
        </div>
    )
}
