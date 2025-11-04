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

interface SettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SettingsDialog({ open, onOpenChange }: SettingsDialogProps) {
  const [language, setLanguage] = useState('es');
  const { toast } = useToast();

  const handleSave = () => {
    // Here you would typically save the preference to the user's profile
    toast({
      title: 'Configuración guardada',
      description: `El idioma se ha establecido a ${language === 'es' ? 'Español' : 'Inglés'}.`,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-center text-xl">Configuración</DialogTitle>
          <p className="text-center text-sm text-muted-foreground pt-1">
            Ajusta las preferencias de la aplicación.
          </p>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="grid gap-3">
            <Label>Idioma</Label>
            <div className="flex gap-2">
              <Button
                variant={language === 'es' ? 'default' : 'outline'}
                onClick={() => setLanguage('es')}
                className={cn('flex-1', language === 'es' && 'border-primary ring-2 ring-primary')}
              >
                Español
              </Button>
              <Button
                 variant={language === 'en' ? 'default' : 'outline'}
                 onClick={() => setLanguage('en')}
                 className={cn('flex-1', language === 'en' && 'border-primary ring-2 ring-primary')}
              >
                Inglés
              </Button>
            </div>
          </div>
        </div>
        <DialogFooter className="flex-col gap-2 sm:flex-col sm:space-x-0">
          <Button onClick={handleSave} className="w-full">Guardar Cambios</Button>
          <DialogClose asChild>
            <Button type="button" variant="ghost" className="w-full">
              Cancelar
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}