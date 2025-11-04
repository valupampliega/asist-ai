'use client';

import { useState } from 'react';
import { generateQuizQuestionsAction } from '@/app/actions';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, ArrowLeft, ArrowRight, Check, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { QuizTopic, QuizQuestion } from '@/lib/types';

interface QuizCardProps {
  topic: QuizTopic;
  onComplete: (score: number, total: number) => void;
  onBack: () => void;
}

type QuizState = 'idle' | 'loading' | 'active' | 'results';

export function QuizCard({ topic, onComplete, onBack }: QuizCardProps) {
  const [quizState, setQuizState] = useState<QuizState>('idle');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [score, setScore] = useState(0);

  const startQuiz = async () => {
    setQuizState('loading');
    const result = await generateQuizQuestionsAction({ topic: topic.id, numQuestions: 5 });
    if (result.success && result.data) {
      setQuestions(result.data.questions);
      setUserAnswers(new Array(result.data.questions.length).fill(null));
      setQuizState('active');
    } else {
      // Handle error (e.g., show a toast)
      console.error(result.error);
      setQuizState('idle');
    }
  };

  const handleAnswerSelect = (answer: string) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answer;
    setUserAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    let finalScore = 0;
    questions.forEach((q, index) => {
      if (q.correctAnswer === userAnswers[index]) {
        finalScore++;
      }
    });
    setScore(finalScore);
    setQuizState('results');
  };

  const resetQuiz = () => {
    setQuizState('idle');
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setScore(0);
  };

  const renderContent = () => {
    switch (quizState) {
      case 'idle':
        return (
          <div className="text-center">
            <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              {topic.icon}
            </div>
            <CardTitle className="text-2xl">{topic.title}</CardTitle>
            <CardDescription className="mt-2 mb-6">{topic.description}</CardDescription>
            <Button size="lg" onClick={startQuiz}>Empezar Quiz</Button>
          </div>
        );
      case 'loading':
        return (
          <div className="flex flex-col items-center justify-center text-center">
            <Loader2 className="size-12 animate-spin text-primary mb-4" />
            <CardTitle>Generando tu quiz...</CardTitle>
            <CardDescription>La IA está creando preguntas únicas para ti.</CardDescription>
          </div>
        );
      case 'active':
        const question = questions[currentQuestionIndex];
        return (
          <div>
            <div className="mb-4 flex items-center justify-between text-sm text-muted-foreground">
              <Button variant="ghost" size="sm" onClick={onBack} className="p-0 h-auto">
                <ArrowLeft className="mr-1" /> Volver
              </Button>
              <span>Pregunta {currentQuestionIndex + 1} de {questions.length}</span>
            </div>
            <p className="font-bold text-lg mb-6">{question.question}</p>
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <Button
                  key={index}
                  variant={userAnswers[currentQuestionIndex] === option ? 'default' : 'outline'}
                  className="w-full h-auto justify-start text-left py-3 whitespace-normal"
                  onClick={() => handleAnswerSelect(option)}
                >
                  <div className={cn(
                      "mr-3 size-5 rounded-full border-2 flex-shrink-0",
                      userAnswers[currentQuestionIndex] === option ? "bg-primary-foreground border-primary-foreground" : "border-primary"
                  )} />
                  {option}
                </Button>
              ))}
            </div>
            <div className="mt-8 flex justify-between items-center">
              <Button variant="outline" onClick={handlePrev} disabled={currentQuestionIndex === 0}>
                <ArrowLeft className="mr-2" /> Anterior
              </Button>
              {currentQuestionIndex === questions.length - 1 ? (
                <Button onClick={handleSubmit} disabled={!userAnswers.every(a => a !== null)}>
                  Enviar Respuestas <Send className="ml-2" />
                </Button>
              ) : (
                <Button onClick={handleNext}>
                  Siguiente <ArrowRight className="ml-2" />
                </Button>
              )}
            </div>
          </div>
        );
        case 'results':
            let message = '';
            const percentage = (score / questions.length) * 100;
            if (percentage === 100) {
              message = '¡Excelente trabajo! Has acertado todas las preguntas.';
            } else if (percentage >= 75) {
              message = '¡Muy bien! Tienes un gran conocimiento del tema.';
            } else if (percentage >= 50) {
              message = 'No está mal, pero hay espacio para mejorar. ¡Sigue practicando!';
            } else {
              message = 'Necesitas repasar un poco. ¡No te rindas, vuelve a intentarlo!';
            }
      
            return (
              <div className="text-center">
                <h2 className="text-2xl font-bold">Resultados del Quiz</h2>
                <p className="text-5xl font-bold my-4">
                  {score}/{questions.length}
                </p>
                <p className="text-muted-foreground mb-6">{message}</p>
                <div className="flex flex-col gap-3">
                    <Button size="lg" onClick={() => onComplete(score, questions.length)}>
                        Volver a Gamificación
                    </Button>
                    <Button size="lg" variant="outline" onClick={resetQuiz}>
                        Jugar de nuevo
                    </Button>
                </div>
              </div>
            );
    }
  };

  return (
    <Card className="shadow-lg w-full max-w-2xl mx-auto">
      <CardContent className="p-6">
        <AnimatePresence mode="wait">
            <motion.div
                key={quizState}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
            >
             {renderContent()}
            </motion.div>
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
