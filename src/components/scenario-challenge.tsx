'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  motion,
  AnimatePresence,
} from 'framer-motion';
import { CheckCircle, XCircle, ArrowRight, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Scenario, ScenarioStep } from '@/lib/types';
import { useTranslation } from '@/context/i18n-context';

interface ScenarioChallengeProps {
  scenario: Scenario;
  onComplete: () => void;
}

type AnswerState = 'unanswered' | 'correct' | 'incorrect';

export function ScenarioChallenge({
  scenario,
  onComplete,
}: ScenarioChallengeProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [answerState, setAnswerState] = useState<AnswerState>('unanswered');
  const [feedback, setFeedback] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);
  const { t, language } = useTranslation();

  const currentStep: ScenarioStep = scenario.steps[currentStepIndex];

  const handleOptionSelect = (isCorrect: boolean, feedbackMsg: string) => {
    if (answerState !== 'unanswered') return;

    setFeedback(feedbackMsg);
    if (isCorrect) {
      setAnswerState('correct');
    } else {
      setAnswerState('incorrect');
    }
  };

  const handleNextStep = () => {
    if (currentStepIndex < scenario.steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
      setAnswerState('unanswered');
      setFeedback('');
    } else {
      setIsCompleted(true);
    }
  };

  const OptionButton = ({
    text,
    isCorrect,
    feedback,
  }: {
    text: string;
    isCorrect: boolean;
    feedback: string;
  }) => {
    const isSelected = answerState !== 'unanswered';
    let buttonVariant: 'secondary' | 'default' | 'destructive' = 'secondary';
    let Icon = null;

    if (isSelected) {
      if (isCorrect) {
        buttonVariant = 'default';
        Icon = <CheckCircle className="size-5" />;
      } else {
        buttonVariant = 'destructive';
        Icon = <XCircle className="size-5" />;
      }
    }

    return (
      <Button
        variant={buttonVariant}
        className="h-auto w-full justify-start text-left whitespace-normal py-3"
        onClick={() => handleOptionSelect(isCorrect, feedback)}
        disabled={isSelected && !isCorrect}
      >
        {Icon && <div className="mr-3 flex-shrink-0">{Icon}</div>}
        <span className="flex-1">{text}</span>
      </Button>
    );
  };
  
  if (isCompleted) {
    return (
      <div className="flex flex-col items-center justify-center p-4 text-center">
        <CheckCircle className="size-20 text-green-500 mb-4" />
        <h2 className="text-2xl font-bold">{t('scenario.completedTitle')}</h2>
        <p className="text-muted-foreground mt-2 mb-6">
          {t('scenario.completedDescription', { title: scenario.title[language] })}
        </p>
        <Button onClick={onComplete}>
          {t('scenario.backToGamification')} <ArrowRight className="ml-2" />
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Card className="overflow-hidden shadow-lg">
        <div className="relative h-64 w-full">
          <Image
            src={currentStep.image}
            alt={`Step ${currentStepIndex + 1} for ${scenario.title[language]}`}
            fill
            className="object-cover"
          />
          <div className="absolute bottom-0 left-0 bg-black/50 text-white p-2 text-xs rounded-tr-lg">
            {t('scenario.step', { current: currentStepIndex + 1, total: scenario.steps.length })}
          </div>
        </div>
        <CardContent className="p-6">
          <p className="mb-4 font-medium text-lg leading-tight">{currentStep.question[language]}</p>
          <div className="space-y-3">
            {currentStep.options.map((opt, index) => (
              <OptionButton key={index} text={opt.text[language]} isCorrect={opt.isCorrect} feedback={opt.feedback[language]} />
            ))}
          </div>
        </CardContent>
      </Card>

      <AnimatePresence>
        {answerState !== 'unanswered' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className={cn(
              'mt-4 rounded-lg p-4 text-sm',
              answerState === 'correct'
                ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200'
                : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200'
            )}
          >
            <p className="font-bold mb-1">{answerState === 'correct' ? t('scenario.correct') : t('scenario.incorrect')}</p>
            <p>{feedback}</p>
            {answerState === 'correct' && (
              <Button
                size="sm"
                onClick={handleNextStep}
                className="mt-3 w-full"
              >
                {currentStepIndex === scenario.steps.length - 1 ? t('tutorial.finish') : t('quiz.next')}
                <ArrowRight className="ml-2" />
              </Button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
