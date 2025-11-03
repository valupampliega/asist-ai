'use client';

import { useState, useTransition } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader, Award, Repeat, CheckCircle, XCircle, Swords } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  RadioGroup,
  RadioGroupItem,
} from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { learningContent } from '@/lib/data';
import type { QuizQuestion } from '@/lib/types';
import { generateQuizQuestionsAction } from './actions';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type QuizState = 'selecting' | 'loading' | 'active' | 'results';

export function QuizInterface() {
  const [quizState, setQuizState] = useState<QuizState>('selecting');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const startQuiz = (topicContent: string) => {
    setQuizState('loading');
    startTransition(async () => {
      const result = await generateQuizQuestionsAction({
        content: topicContent,
        numQuestions: 5,
      });
      if (result.success && result.data) {
        setQuestions(result.data.questions);
        setQuizState('active');
        setCurrentQuestionIndex(0);
        setUserAnswers([]);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
        setQuizState('selecting');
      }
    });
  };

  const handleNextQuestion = () => {
    if (selectedAnswer) {
      setUserAnswers([...userAnswers, selectedAnswer]);
      setSelectedAnswer(null);
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        setQuizState('results');
      }
    }
  };
  
  const resetQuiz = () => {
    setQuizState('selecting');
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setSelectedAnswer(null);
  };

  const score = userAnswers.reduce((acc, answer, index) => {
    return answer === questions[index].correctAnswer ? acc + 1 : acc;
  }, 0);
  
  const progress = (currentQuestionIndex / questions.length) * 100;

  if (quizState === 'selecting') {
    return (
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Selecciona un Tema</CardTitle>
          <CardDescription>
            Elige un tema para poner a prueba tus conocimientos.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {learningContent.map((topic) => (
            <Button
              key={topic.title}
              variant="outline"
              className="h-auto justify-start gap-4 p-4 text-left"
              onClick={() => startQuiz(topic.steps.join(' '))}
            >
              <span className="text-primary">{topic.icon}</span>
              <div>
                <p className="font-semibold">{topic.title}</p>
                <p className="text-sm text-muted-foreground">{topic.shortDescription}</p>
              </div>
            </Button>
          ))}
        </CardContent>
      </Card>
    );
  }

  if (quizState === 'loading') {
    return (
      <Card className="flex flex-col items-center justify-center p-12 shadow-lg">
        <Loader className="mb-4 size-8 animate-spin text-primary" />
        <p className="text-lg text-muted-foreground">
          Generando tu prueba...
        </p>
      </Card>
    );
  }
  
  if (quizState === 'results') {
    const isSuccess = (score / questions.length) >= 0.8;
    return (
      <Card className="shadow-lg">
        <CardHeader className="items-center text-center">
            <Award className={cn("size-12 mb-4", isSuccess ? "text-green-500" : "text-destructive")} />
            <CardTitle className="text-2xl">¡Prueba Completada!</CardTitle>
            <CardDescription>Obtuviste</CardDescription>
            <p className="text-4xl font-bold">{score} / {questions.length}</p>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {questions.map((q, index) => (
              <li key={index} className="rounded-md border p-4">
                <p className="mb-2 font-medium">{q.question}</p>
                <div className="flex items-center gap-2 text-sm">
                  {userAnswers[index] === q.correctAnswer ? (
                    <CheckCircle className="size-4 text-green-500" />
                  ) : (
                    <XCircle className="size-4 text-destructive" />
                  )}
                  <span className={cn(userAnswers[index] !== q.correctAnswer && "line-through text-muted-foreground")}>
                    Tu respuesta: {userAnswers[index]}
                  </span>
                </div>
                {userAnswers[index] !== q.correctAnswer && (
                  <div className="flex items-center gap-2 text-sm mt-1">
                    <CheckCircle className="size-4 text-green-500" />
                    <span>Respuesta correcta: {q.correctAnswer}</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter className="justify-center">
            <Button onClick={resetQuiz}>
                <Repeat className="mr-2 size-4" />
                Hacer Otra Prueba
            </Button>
        </CardFooter>
      </Card>
    )
  }

  const currentQuestion = questions[currentQuestionIndex];
  
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <Progress value={progress} className="mb-4" />
        <CardTitle>Pregunta {currentQuestionIndex + 1} de {questions.length}</CardTitle>
        <CardDescription className="text-lg">{currentQuestion.question}</CardDescription>
      </CardHeader>
      <CardContent>
        <AnimatePresence mode="wait">
        <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
        >
          <RadioGroup 
            value={selectedAnswer ?? ''} 
            onValueChange={setSelectedAnswer}
            className="space-y-3"
          >
            {currentQuestion.options.map((option, index) => (
              <Label key={index} className="flex items-center gap-4 rounded-md border p-4 hover:bg-muted/50 cursor-pointer has-[[data-state=checked]]:border-primary">
                <RadioGroupItem value={option} id={`option-${index}`} />
                <span>{option}</span>
              </Label>
            ))}
          </RadioGroup>
        </motion.div>
        </AnimatePresence>
      </CardContent>
      <CardFooter>
        <Button onClick={handleNextQuestion} disabled={!selectedAnswer}>
          {currentQuestionIndex < questions.length - 1 ? 'Siguiente Pregunta' : 'Finalizar Prueba'}
        </Button>
      </CardFooter>
    </Card>
  );
}
