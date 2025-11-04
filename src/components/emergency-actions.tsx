
'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, MessageSquareWarning, Hospital, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import type { UserProgress } from '@/lib/types';
import { doc } from 'firebase/firestore';
import { findNearbyHospitalsAction } from '@/app/actions';
import { useTranslation } from '@/context/i18n-context';

export function EmergencyActions() {
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();
  const { t } = useTranslation();
  const isLoggedIn = !!user;
  const [isFindingHospitals, setIsFindingHospitals] = useState(false);

  const userProgressRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'userProgress', user.uid);
  }, [firestore, user]);

  const { data: userProgress, isLoading: isLoadingProgress } =
    useDoc<UserProgress>(userProgressRef);

  const handleNotifyContacts = () => {
    if (
      !userProgress ||
      !userProgress.emergencyContacts ||
      userProgress.emergencyContacts.length === 0
    ) {
      toast({
        variant: 'destructive',
        title: 'No hay contactos de emergencia',
        description: 'Añade contactos en tu perfil para poder notificarlos.',
      });
      return;
    }

    toast({
      title: 'Notificando contactos...',
      description: 'Enviando mensajes a tus contactos de emergencia.',
    });
  };

  const handleFindHospitals = () => {
    if (!navigator.geolocation) {
      toast({
        variant: 'destructive',
        title: 'Geolocalización no soportada',
        description: 'Tu navegador no permite obtener la ubicación.',
      });
      return;
    }

    setIsFindingHospitals(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const result = await findNearbyHospitalsAction({ latitude, longitude });

        if (result.success && result.url) {
          // Use window.location.href for better compatibility on mobile, especially iOS.
          // This avoids popup blockers after async operations.
          window.location.href = result.url;
        } else {
          toast({
            variant: 'destructive',
            title: 'Error al buscar hospitales',
            description:
              result.error ||
              'No se pudo generar el enlace de búsqueda. Revisa la configuración del backend.',
          });
        }
        setIsFindingHospitals(false);
      },
      (error) => {
        toast({
          variant: 'destructive',
          title: 'Error de ubicación',
          description:
            'No se pudo obtener tu ubicación. Por favor, revisa tus permisos.',
        });
        console.error('Error getting location:', error);
        setIsFindingHospitals(false);
      }
    );
  };

  return (
    <Card className="shadow-lg">
      <CardContent className="p-6">
        <h3 className="mb-1 font-headline text-xl font-bold">
          {t('home.actionsTitle')}
        </h3>
        <p className="mb-4 text-sm text-muted-foreground">
          {t('home.actionsDescription')}
        </p>
        <div className="space-y-3">
          <Button className="w-full h-12 text-sm" asChild>
            <a href="tel:107">
              <Phone className="mr-2" /> {t('home.callEmergency')}
            </a>
          </Button>
          <Button
            variant="destructive"
            className="w-full h-12 text-sm"
            onClick={handleNotifyContacts}
            disabled={!isLoggedIn || isLoadingProgress}
            title={
              !isLoggedIn ? 'Debes iniciar sesión para usar esta función' : ''
            }
          >
            {isLoadingProgress ? (
              <Loader2 className="mr-2 animate-spin" />
            ) : (
              <MessageSquareWarning className="mr-2" />
            )}
            {t('home.notifyContacts')}
          </Button>
          <Button
            variant="outline"
            className='w-full h-12 text-sm'
            onClick={handleFindHospitals}
            disabled={isFindingHospitals}
          >
            {isFindingHospitals ? (
              <Loader2 className="mr-2 animate-spin" />
            ) : (
              <Hospital className="mr-2" />
            )}
            {t('home.findHospitals')}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
