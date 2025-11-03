import { QuizInterface } from '@/app/quiz-interface';

export default function QuizPage() {
  return (
    <div className="container mx-auto max-w-4xl p-4 md:p-8">
      <header className="mb-8 text-left">
        <h1 className="font-headline text-2xl font-bold tracking-tight">
          Gamificación
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          ¡Aprende jugando! Pon a prueba tus conocimientos con estos quizzes y
          tutoriales.
        </p>
      </header>
      <QuizInterface />
    </div>
  );
}
