
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { tutorialSteps } from '@/lib/tutorial';
import type { Message, LocalizedString } from '@/lib/types';
import { ArrowRight, CheckCircle, UserRound, Check } from 'lucide-react';
import { useTranslation } from '@/context/i18n-context';

interface InteractiveTutorialProps {
  onComplete: () => void;
}

const AssistantIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 4L13.8492 9.15076L19 11L13.8492 12.8492L12 18L10.1508 12.8492L5 11L10.1508 9.15076L12 4Z"
        stroke="hsl(var(--primary))"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 6L17 8"
        stroke="hsl(var(--primary))"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 17L6 19"
        stroke="hsl(var(--primary))"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

export function InteractiveTutorial({ onComplete }: InteractiveTutorialProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [userOptions, setUserOptions] = useState<LocalizedString[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const { t, language } = useTranslation();

  useEffect(() => {
    // Start the tutorial
    const firstStep = tutorialSteps[0];
    setMessages([{ role: 'assistant', content: firstStep.assistantMessage[language] }]);
    setTimeout(() => setUserOptions(firstStep.userOptions), 500);
    setShowOptions(true);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  useEffect(() => {
    // Scroll to the bottom of the chat
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, showOptions]);

  const handleOptionSelect = (option: LocalizedString) => {
    // Add user's choice to messages
    setMessages(prev => [...prev, { role: 'user', content: option[language] }]);
    setUserOptions([]); // Hide options while assistant "thinks"
    setShowOptions(false);

    setTimeout(() => {
        const nextStepIndex = currentStep + 1;
        if (nextStepIndex < tutorialSteps.length) {
            const nextStep = tutorialSteps[nextStepIndex];
            setMessages(prev => [...prev, { role: 'assistant', content: nextStep.assistantMessage[language] }]);
            
            if (nextStep.userOptions && nextStep.userOptions.length > 0) {
                setTimeout(() => {
                    setUserOptions(nextStep.userOptions);
                    setShowOptions(true);
                }, 500);
            } else if (nextStep.isLastStep) {
                setIsCompleted(true);
            }

            setCurrentStep(nextStepIndex);
        }
      }, 1000); // Simulate thinking delay
  };

  return (
    <div className="flex h-full flex-col max-w-4xl mx-auto">
        <h1 className="font-headline text-2xl font-bold tracking-tight text-center mb-2">
            {t('tutorial.title')}
        </h1>
        <p className="text-sm text-muted-foreground text-center mb-8">
            {t('tutorial.description')}
        </p>
      
        <div ref={chatContainerRef} className="flex-1 space-y-4 overflow-y-auto no-scrollbar pb-4 pr-2">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className={cn('shadow-lg', message.role === 'user' ? 'bg-secondary' : 'bg-muted')}>
                <CardContent className="p-4 flex items-start gap-3">
                  {message.role === 'user' && <UserRound className="flex-shrink-0 text-primary mt-1" />}
                  {message.role === 'assistant' && <AssistantIcon />}
                  <div className={cn("prose prose-sm dark:prose-invert max-w-none pt-1 flex-1", message.role === 'user' ? 'text-secondary-foreground' : 'text-foreground')} dangerouslySetInnerHTML={{ __html: message.content.replace(/\n/g, '<br />') }} />
                </CardContent>
              </Card>
            </motion.div>
          ))}
          {!isCompleted && userOptions.length === 0 && messages.length > 0 && (
             <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.3 }}
         >
           <Card className="bg-muted shadow-lg">
             <CardContent className="p-4">
               <div className="flex items-center gap-3">
                 <AssistantIcon />
                 <div className="h-2 w-12 animate-[pulse_1.5s_cubic-bezier(0.4,0,0.6,1)_infinite] rounded-full bg-primary/30" />
               </div>
             </CardContent>
           </Card>
         </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="mt-auto pt-4">
        {isCompleted ? (
             <motion.div
             initial={{ opacity: 0, scale: 0.8 }}
             animate={{ opacity: 1, scale: 1 }}
             className="text-center p-4 bg-green-100 dark:bg-green-900/50 rounded-lg"
           >
             <CheckCircle className="mx-auto size-12 text-green-600 mb-2" />
             <h3 className="text-lg font-bold text-green-800 dark:text-green-300">{t('tutorial.completedTitle')}</h3>
             <p className="text-sm text-green-700 dark:text-green-400 mb-4">{t('tutorial.completedDescription')}</p>
             <Button onClick={onComplete}>
               {t('tutorial.finish')} <Check className="ml-2" />
             </Button>
           </motion.div>
        ) : (
            <div className="flex flex-col gap-2">
                <AnimatePresence>
                {showOptions && userOptions.map((option, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                        <Button
                        variant="outline"
                        className="w-full justify-between items-center text-left h-auto py-3"
                        onClick={() => handleOptionSelect(option)}
                        >
                        <span>{option[language]}</span>
                        <ArrowRight className="size-4" />
                        </Button>
                    </motion.div>
                ))}
                </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
