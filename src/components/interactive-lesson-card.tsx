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
        'shadow-lg cursor-pointer transition-all hover:shadow-xl hover:-translate-y-1',
        isLocked && 'bg-muted/50 cursor-not-allowed hover:shadow-lg hover:-translate-y-0',
        isCompleted && 'bg-green-50 border-green-200'
      )}
    >
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-background rounded-full">{icon}</div>
          <div className="flex-1">
            <h4 className="font-bold text-sm">{title}</h4>
            <p className="text-xs text-muted-foreground">{description}</p>
          </div>
          {isLocked ? (
            <Lock className="size-5 text-muted-foreground" />
          ) : isCompleted ? (
            <CheckCircle className="size-5 text-green-500" />
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
