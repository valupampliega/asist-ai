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
import { useTranslation } from '@/context/i18n-context';

export default function LearnPage() {
  const { user, isUserLoading } = useUser();
  const { t, language } = useTranslation();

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
          {t('learn.title')}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground text-center">
          {t('learn.description')}
        </p>
      </header>
      {user ? <LoggedInContent /> : <LoggedOutContent />}
    </div>
  );
}

function LoggedInContent() {
  const { t, language } = useTranslation();
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl">{t('learn.offlineGuides')}</CardTitle>
        <CardDescription>
          {t('learn.offlineGuidesDescription')}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {learningContent.map((item, index) => (
            <AccordionItem value={`item-${index}`} key={item.id}>
              <AccordionTrigger className="text-sm font-bold hover:no-underline">
                <div className="flex items-center gap-4">
                  <span className="text-primary">{item.icon}</span>
                  {item.title[language]}
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  <p className="mb-6">{item.description[language]}</p>

                  <h3 className="font-headline text-lg">Pasos:</h3>
                  <ol className="space-y-4">
                    {item.steps.map((step, stepIndex) => (
                      <li key={stepIndex}>
                        <span>{step.text[language]}</span>
                        {step.image && (
                          <div className="mt-2 overflow-hidden rounded-md border">
                            <Image
                              src={step.image}
                              alt={`${item.title[language]} - Step ${
                                stepIndex + 1
                              }`}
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
                      <strong>Nota:</strong> {item.note[language]}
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
  const { t } = useTranslation();
  return (
    <Card className="shadow-lg border-destructive/20 bg-destructive/5">
      <CardContent className="p-8 text-center">
        <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-destructive/10">
          <Lock className="size-8 text-destructive" />
        </div>
        <h2 className="text-xl font-bold">{t('learn.lockedContentTitle')}</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {t('learn.lockedContentDescription.part1')}{' '}
          <Link href="/login" className="text-primary hover:underline">
            {t('learn.lockedContentDescription.link1')}
          </Link>{' '}
          {t('learn.lockedContentDescription.part2')}{' '}
          <Link href="/login" className="text-primary hover:underline">
            {t('learn.lockedContentDescription.link2')}
          </Link>
          .
        </p>
      </CardContent>
    </Card>
  );
}
