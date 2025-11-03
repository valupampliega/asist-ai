import { QuizInterface } from '@/app/quiz-interface';

export default function QuizPage() {
  return (
    <div className="container mx-auto max-w-4xl p-4 md:p-8">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight">
          Pon a Prueba tu Conocimiento
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Refuerza tu aprendizaje con pruebas interactivas.
        </p>
      </header>
      <QuizInterface />
    </div>
  );
}
