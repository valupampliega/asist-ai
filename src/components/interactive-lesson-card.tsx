'use client';

import type { ReactNode } from 'react';
import { CheckCircle, Lock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface InteractiveLessonCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  isCompleted: boolean;
  isLocked?: boolean;
}

export function InteractiveLessonCard({
  title,
  description,
  icon,
  isCompleted,
  isLocked = false,
}: InteractiveLessonCardProps) {
  return (
    <Card
      className={cn(
        'shadow-lg cursor-pointer transition-all h-full hover:shadow-xl hover:-translate-y-1',
        isLocked && 'bg-muted/50 text-muted-foreground cursor-not-allowed hover:shadow-lg hover:-translate-y-0',
        isCompleted && 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800'
      )}
    >
      <CardContent className="p-4 flex flex-col h-full">
        <div className="flex items-start gap-4 flex-1">
          <div className={cn("p-2 bg-background rounded-full mt-1", isLocked && 'bg-muted')}>
            {isLocked ? <Lock className="text-muted-foreground" /> : icon}
            </div>
          <div className="flex-1">
            <h4 className="font-bold text-sm">{title}</h4>
            <p className="text-xs">{description}</p>
          </div>
          {isCompleted && !isLocked && (
            <CheckCircle className="size-5 text-green-500" />
          )}
        </div>
      </CardContent>
    </Card>
  );
}
