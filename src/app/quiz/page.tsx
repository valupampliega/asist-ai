
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { QuizInterface } from '@/app/quiz-interface';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { Loader2, Lock, ArrowLeft } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { InteractiveTutorial } from '@/components/interactive-tutorial';
import { updateUserProgress, updateUserQuizScore } from '@/lib/firestore';
import type { UserProgress, Scenario, QuizTopic } from '@/lib/types';
import { doc, arrayUnion } from 'firebase/firestore';
import { ScenarioChallenge } from '@/components/scenario-challenge';
import { QuizCard } from '@/components/quiz-card';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/context/i18n-context';
import { Trans } from 'react-i18next/TransWithoutContext';

function GamificationContent() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const [view, setView] = useState<ViewState>('main');
  const [activeScenario, setActiveScenario] = useState<Scenario | null>(null);
  const [activeQuizTopic, setActiveQuizTopic] = useState<QuizTopic | null>(null);
  const { t } = useTranslation();

  const userProgressRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'userProgress', user.uid);
  }, [firestore, user]);

  const { data: userProgress, isLoading: isProgressLoading } =
    useDoc<UserProgress>(userProgressRef);

  const handleStartTutorial = () => setView('tutorial');
  const handleCompleteTutorial = async () => {
    setView('main');
    if (user && userProgress && !userProgress.tutorialCompleted) {
      await updateUserProgress(user.uid, { tutorialCompleted: true });
    }
  };

  const handleStartScenario = (scenario: Scenario) => {
    setActiveScenario(scenario);
    setView('scenario');
  };

  const handleCompleteScenario = async (scenarioId: string) => {
    setView('main');
    setActiveScenario(null);
    if (
      user &&
      userProgress &&
      !userProgress.completedScenarioTopics.includes(scenarioId)
    ) {
      await updateUserProgress(user.uid, {
        completedScenarioTopics: arrayUnion(scenarioId),
      });
    }
  };

  const handleStartQuiz = (topic: QuizTopic) => {
    setActiveQuizTopic(topic);
    setView('quiz');
  };

  const handleCompleteQuiz = async (
    topicId: string,
    score: number,
    total: number
  ) => {
    setView('main');
    setActiveQuizTopic(null);
    if (user) {
      await updateUserQuizScore(user.uid, topicId, { score, total });
    }
  };

  if (isUserLoading || isProgressLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  const renderContent = () => {
    if (!user) {
      return <LoggedOutContent />;
    }

    switch (view) {
      case 'tutorial':
        return <InteractiveTutorial onComplete={handleCompleteTutorial} />;
      case 'scenario':
        if (!activeScenario) {
          setView('main'); // Should not happen, but as a fallback
          return null;
        }
        return (
          <ScenarioChallenge
            scenario={activeScenario}
            onComplete={() => handleCompleteScenario(activeScenario.id)}
          />
        );
      case 'quiz':
        if (!activeQuizTopic) {
          setView('main'); // Fallback
          return null;
        }
        return (
          <QuizCard
            topic={activeQuizTopic}
            onComplete={(score, total) =>
              handleCompleteQuiz(activeQuizTopic.id, score, total)
            }
          />
        );
      case 'main':
      default:
        return (
          <>
            <header className="mb-8 text-center">
              <h1 className="font-headline text-2xl font-bold tracking-tight">
                {t('gamification.title')}
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                {t('gamification.description')}
              </p>
            </header>
            <QuizInterface
              onStartTutorial={handleStartTutorial}
              onStartScenario={handleStartScenario}
              onStartQuiz={handleStartQuiz}
              userProgress={userProgress}
            />
          </>
        );
    }
  };

  return (
    <div className="container mx-auto max-w-4xl p-4 md:p-8">
      {view !== 'main' && (
        <Button
          variant="ghost"
          onClick={() => setView('main')}
          className="mb-6"
        >
          <ArrowLeft className="mr-2" />
          {t('gamification.backToGamification')}
        </Button>
      )}
      {renderContent()}
    </div>
  );
}

function LoggedOutContent() {
    const { t } = useTranslation();
    return (
      <Card className="shadow-lg border-destructive/20 bg-destructive/5">
        <CardContent className="p-8 text-center">
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-destructive/10">
            <Lock className="size-8 text-destructive" />
          </div>
          <h2 className="text-xl font-bold">{t('gamification.lockedContentTitle')}</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            <Trans i18nKey="gamification.lockedContentDescription">
              Para acceder a nuestras lecciones interactivas y juegos, por favor{' '}
              <Link href="/login" className="text-primary hover:underline">
                crea una cuenta
              </Link>{' '}
              o{' '}
              <Link href="/login" className="text-primary hover:underline">
                inicia sesión
              </Link>
              .
            </Trans>
          </p>
        </CardContent>
      </Card>
    );
  }

type ViewState = 'main' | 'tutorial' | 'scenario' | 'quiz';

export default function GamificationPage() {
  return (
      <GamificationContent />
  );
}
