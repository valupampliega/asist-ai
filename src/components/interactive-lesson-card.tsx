'use client';

import type { ReactNode } from 'react';
import { CheckCircle, Lock, ChevronRight } from 'lucide-react';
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
        'shadow-lg cursor-pointer transition-all h-full hover:shadow-xl hover:-translate-y-1 bg-card',
        isLocked && 'bg-muted/50 text-muted-foreground cursor-not-allowed hover:shadow-lg hover:-translate-y-0',
        isCompleted && 'border-green-200 dark:border-green-800'
      )}
    >
      <CardContent className="p-4 flex items-center gap-4">
        <div className={cn("p-3 bg-primary/10 rounded-lg", isLocked && 'bg-muted')}>
            {isLocked ? <Lock className="size-5 text-muted-foreground" /> : icon}
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-base">{title}</h4>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <ChevronRight className="size-5 text-muted-foreground" />
      </CardContent>
    </Card>
  );
}
