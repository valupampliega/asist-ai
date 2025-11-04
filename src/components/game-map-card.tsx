'use client';

import { Lock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/context/i18n-context';

export function GameMapCard() {
    const { t } = useTranslation();
  return (
    <Card
      className={cn(
        'shadow-lg cursor-not-allowed transition-all h-full bg-muted/50 text-muted-foreground'
      )}
    >
      <CardContent className="p-4 flex items-center gap-4">
        <div className={cn("p-3 bg-muted rounded-lg")}>
            <Lock className="size-5 text-muted-foreground" />
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-base">{t('gamification.gameMap.title')}</h4>
          <p className="text-sm">{t('gamification.gameMap.description')}</p>
        </div>
      </CardContent>
    </Card>
  );
}
