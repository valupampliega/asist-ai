'use client';

import React from 'react';
import {
  Award,
  School,
  ChevronRight,
  Sparkles,
  Lock,
} from 'lucide-react';
import type { UserProgress, Scenario, QuizTopic } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/context/i18n-context';
import { scenarios, quizTopics } from '@/lib/data';
import { InteractiveLessonCard } from '@/components/interactive-lesson-card';
import { AppQuickGuide } from '@/components/app-quick-guide';
import { GameMapCard } from '@/components/game-map-card';

interface QuizInterfaceProps {
  onStartTutorial: () => void;
  onStartScenario: (scenario: Scenario) => void;
  onStartQuiz: (topic: QuizTopic) => void;
  userProgress: UserProgress | null;
}

export function QuizInterface({
  onStartTutorial,
  onStartScenario,
  onStartQuiz,
  userProgress,
}: QuizInterfaceProps) {
  const { t, language } = useTranslation();
  const tutorialCompleted = userProgress?.tutorialCompleted || false;
  const completedScenarios = userProgress?.completedScenarioTopics || [];
  const isLoggedIn = !!userProgress;

  return (
    <div className="space-y-8">
      {/* Interactive Lessons Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Award className="size-6 text-primary" />
          <h3 className="font-headline text-xl font-bold">
            {t('gamification.interactiveLessons')}
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-4">
          <div onClick={isLoggedIn ? onStartTutorial : undefined}>
            <InteractiveLessonCard
              title={t('gamification.tutorialTitle')}
              description={t('gamification.tutorialDescription')}
              icon={<School className="size-5 text-primary" />}
              isCompleted={tutorialCompleted}
              isLocked={!isLoggedIn}
            />
          </div>
          <AppQuickGuide />
        </div>
      </div>

      {/* Scenario Challenges Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Award className="size-6 text-primary" />
          <h3 className="font-headline text-xl font-bold">
            {t('gamification.scenarioChallenges')}
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {scenarios.map((scenario, index) => {
            // Logic to lock scenarios sequentially
            const isLocked = !isLoggedIn || (index > 0 && !completedScenarios.includes(scenarios[index - 1].id));
            return (
              <div key={scenario.id} onClick={!isLocked ? () => onStartScenario(scenario) : undefined}>
                <InteractiveLessonCard
                  title={`${t('gamification.scenarioTitle')}: ${scenario.title[language]}`}
                  description={scenario.description[language]}
                  icon={scenario.icon}
                  isCompleted={completedScenarios.includes(scenario.id)}
                  isLocked={isLocked}
                />
              </div>
            );
          })}
        </div>
      </div>

       {/* Quizzes Section */}
       <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Sparkles className="size-6 text-primary" />
          <h3 className="font-headline text-xl font-bold">
            {t('gamification.quizzes')}
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {quizTopics.map((topic) => (
            <div key={topic.id} onClick={isLoggedIn ? () => onStartQuiz(topic) : undefined}>
               <InteractiveLessonCard
                title={topic.title[language]}
                description={topic.description[language]}
                icon={topic.icon}
                isCompleted={!!userProgress?.quizScores[topic.id]}
                isLocked={!isLoggedIn}
              />
            </div>
          ))}
        </div>
      </div>


      {/* Interactive Games Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Sparkles className="size-6 text-primary" />
          <h3 className="font-headline text-xl font-bold">
            {t('gamification.interactiveGames')}
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-4">
          <GameMapCard />
        </div>
      </div>
    </div>
  );
}
