
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { useTranslation } from '@/context/i18n-context';

interface SettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SettingsDialog({ open, onOpenChange }: SettingsDialogProps) {
  const { language, setLanguage, t } = useTranslation();
  const [selectedLanguage, setSelectedLanguage] = useState(language);
  const { toast } = useToast();

  const handleSave = () => {
    setLanguage(selectedLanguage);
    toast({
      title: t('settings.toast.savedTitle'),
      description: t('settings.toast.savedDescription', { lang: selectedLanguage === 'es' ? 'Español' : 'English' }),
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-center text-xl">{t('settings.title')}</DialogTitle>
          <p className="text-center text-sm text-muted-foreground pt-1">
            {t('settings.description')}
          </p>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="grid gap-3">
            <Label>{t('settings.language')}</Label>
            <div className="flex gap-2">
              <Button
                variant={selectedLanguage === 'es' ? 'default' : 'outline'}
                onClick={() => setSelectedLanguage('es')}
                className={cn('flex-1', selectedLanguage === 'es' && 'border-primary ring-2 ring-primary')}
              >
                Español
              </Button>
              <Button
                 variant={selectedLanguage === 'en' ? 'default' : 'outline'}
                 onClick={() => setSelectedLanguage('en')}
                 className={cn('flex-1', selectedLanguage === 'en' && 'border-primary ring-2 ring-primary')}
              >
                English
              </Button>
            </div>
          </div>
        </div>
        <DialogFooter className="flex-col gap-2 sm:flex-col sm:space-x-0">
          <Button onClick={handleSave} className="w-full">{t('settings.save')}</Button>
          <DialogClose asChild>
            <Button type="button" variant="ghost" className="w-full">
              {t('settings.cancel')}
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
