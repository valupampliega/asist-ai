'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, MessageSquareWarning, Hospital } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';

export function EmergencyActions() {
  const { toast } = useToast();
  const { user } = useUser();
  const isLoggedIn = !!user;

  const handleFindHospitals = () => {
    if (!navigator.geolocation) {
      toast({
        variant: 'destructive',
        title: 'Geolocalización no soportada',
        description: 'Tu navegador no permite obtener la ubicación.',
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        // This URL scheme works on both iOS (Apple Maps) and Android (Google Maps)
        const mapsUrl = `geo:${latitude},${longitude}?q=hospital`;
        window.location.href = mapsUrl;
      },
      (error) => {
        toast({
          variant: 'destructive',
          title: 'Error de ubicación',
          description: 'No se pudo obtener tu ubicación. Por favor, revisa tus permisos.',
        });
        console.error('Error getting location:', error);
      }
    );
  };

  return (
    <Card className="shadow-lg">
      <CardContent className="p-6">
        <h3 className="mb-1 font-headline text-xl font-bold">Acciones de Emergencia</h3>
        <p className="mb-4 text-sm text-muted-foreground">Acceso rápido a servicios críticos.</p>
        <div className="space-y-3">
          <Button className="w-full h-12 text-sm" asChild>
            <a href="tel:107">
              <Phone className="mr-2" /> Llamar a Emergencias
            </a>
          </Button>
          <Button 
            variant="secondary" 
            className={cn("w-full h-12 text-sm", !isLoggedIn && "text-destructive")} 
            asChild
            disabled={!isLoggedIn}
            title={!isLoggedIn ? "Debes iniciar sesión para usar esta función" : ""}
          >
            <a href={isLoggedIn ? "sms:?&body=Estoy%20en%20una%20emergencia.%20Mi%20ubicación%20actual%20es:" : "#"}>
              <MessageSquareWarning className="mr-2" /> Notificar a Contactos
            </a>
          </Button>
           <Button variant="outline" className="w-full h-12 text-sm" onClick={handleFindHospitals}>
              <Hospital className="mr-2" /> Buscar Hospitales
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
