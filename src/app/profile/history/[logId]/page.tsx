
'use client';

import { useParams, useRouter } from 'next/navigation';
import { useDoc, useFirestore, useMemoFirebase, useUser } from '@/firebase';
import { doc } from 'firebase/firestore';
import { ArrowLeft, Loader2, UserRound } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { EmergencyChatLog } from '@/lib/types';
import { format } from 'date-fns';
import { es, enUS } from 'date-fns/locale';
import { useTranslation } from '@/context/i18n-context';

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

export default function HistoryDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { t, language } = useTranslation();
  const logId = params.logId as string;
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const logDocRef = useMemoFirebase(() => {
    if (!user || !logId) return null;
    return doc(
      firestore,
      'userProgress',
      user.uid,
      'emergencyChatLogs',
      logId
    );
  }, [firestore, user, logId]);

  const {
    data: logData,
    isLoading: isLogLoading,
    error,
  } = useDoc<EmergencyChatLog>(logDocRef);

  if (isUserLoading || isLogLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-4 text-center text-destructive">
        <p>{t('history.errorLoading', { message: error.message })}</p>
        <Button onClick={() => router.back()} className="mt-4">
          {t('history.back')}
        </Button>
      </div>
    );
  }

  if (!logData) {
    return (
      <div className="container mx-auto p-4 text-center">
        <p>{t('history.notFound')}</p>
        <Button onClick={() => router.back()} className="mt-4">
          {t('history.back')}
        </Button>
      </div>
    );
  }

  const dateFormat = language === 'es' ? "d 'de' MMMM, yyyy 'a las' HH:mm" : "MMMM d, yyyy 'at' HH:mm";
  const locale = language === 'es' ? es : enUS;

  return (
    <div className="container mx-auto max-w-4xl p-4 md:p-8">
      <Button
        variant="ghost"
        onClick={() => router.push('/profile')}
        className="mb-6"
      >
        <ArrowLeft className="mr-2" />
        {t('history.backToProfile')}
      </Button>
      <header className="mb-8">
        <h1 className="font-headline text-2xl font-bold tracking-tight">
          {t('history.title')}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {t('history.details', { date: format(logData.startedAt.toDate(), dateFormat, { locale })})}
        </p>
      </header>

      <div className="space-y-4">
        {logData.chatHistory.map((message, index) => (
          <Card
            key={index}
            className={cn(
              'shadow-lg',
              message.role === 'user' ? 'bg-muted' : 'bg-secondary'
            )}
          >
            <CardContent className="p-4 flex items-start gap-3">
              {message.role === 'user' && (
                <UserRound className="flex-shrink-0 text-primary mt-1" />
              )}
              {message.role === 'assistant' && (
                <AssistantIcon />
              )}
              <div
                className="prose prose-sm dark:prose-invert max-w-none pt-1"
                dangerouslySetInnerHTML={{
                  __html: message.content
                    .replace(/\n/g, '<br />')
                    .replace(/\\n/g, '<br />'),
                }}
              />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
