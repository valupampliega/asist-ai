'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { learningContent } from '@/lib/data';
import { useUser } from '@/firebase';
import { Loader2, Lock } from 'lucide-react';

export default function LearnPage() {
  const { user, isUserLoading } = useUser();

  if (isUserLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl p-4 md:p-8">
      <header className="mb-8">
        <h1 className="font-headline text-2xl font-bold tracking-tight text-center">
          Aprendizaje
        </h1>
        <p className="mt-2 text-sm text-muted-foreground text-center">
          Obtenga las habilidades y el conocimiento para ayudar a salvar la vida de alguien.
        </p>
      </header>
      {user ? <LoggedInContent /> : <LoggedOutContent />}
    </div>
  );
}

function LoggedInContent() {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl">Guías sin Conexión</CardTitle>
        <CardDescription>
          Procedimientos esenciales para usar sin conexión a internet.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {learningContent.map((item, index) => (
            <AccordionItem value={`item-${index}`} key={item.title}>
              <AccordionTrigger className="text-sm font-bold hover:no-underline">
                <div className="flex items-center gap-4">
                  <span className="text-primary">{item.icon}</span>
                  {item.title}
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  <p className="mb-6">{item.description}</p>

                  <h3 className="font-headline text-lg">Pasos:</h3>
                  <ol className="space-y-4">
                    {item.steps.map((step, stepIndex) => (
                      <li key={stepIndex}>
                        <span>{step.text}</span>
                        {step.image && (
                          <div className="mt-2 overflow-hidden rounded-md border">
                            <Image
                              src={step.image}
                              alt={`${item.title} - Paso ${stepIndex + 1}`}
                              width={800}
                              height={600}
                              className="h-auto w-full"
                            />
                          </div>
                        )}
                      </li>
                    ))}
                  </ol>
                  {item.note && (
                    <p className="mt-6 border-l-4 border-primary pl-4 text-xs italic">
                      <strong>Nota:</strong> {item.note}
                    </p>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}

function LoggedOutContent() {
  return (
    <Card className="shadow-lg border-destructive/20 bg-destructive/5">
      <CardContent className="p-8 text-center">
        <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-destructive/10">
          <Lock className="size-8 text-destructive" />
        </div>
        <h2 className="text-xl font-bold">Contenido Bloqueado</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Para acceder a nuestras guías detalladas de primeros auxilios, por
          favor{' '}
          <Link href="/login" className="text-primary hover:underline">
            crea una cuenta
          </Link>{' '}
          o{' '}
          <Link href="/login" className="text-primary hover:underline">
            inicia sesión
          </Link>
          .
        </p>
      </CardContent>
    </Card>
  );
}
