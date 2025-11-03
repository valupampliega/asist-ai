'use client';

import { useState, useEffect } from 'react';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Calendar as CalendarIcon,
  Save,
  Settings,
  User as UserIcon,
  PlusCircle,
  History,
  LogOut,
} from 'lucide-react';

export default function ProfilePage() {
  // Mock data for a logged-in user
  const userData = {
    name: 'Valentina',
    email: 'valentinapampliega@hotmail.com',
    fullName: 'Valentina Pampliega',
    dni: '12345678A',
    birthDate: '1995-08-20',
    address: 'Calle Falsa 123',
    phone: '600123456',
    landline: '911234567',
    medicalInsurance: 'Sanitas',
    insuranceId: '0123456789',
    bloodType: 'O+',
    preexistingConditions: 'Ninguna',
  };

  const [formattedBirthDate, setFormattedBirthDate] = useState('');

  useEffect(() => {
    // This ensures date formatting only happens on the client, avoiding hydration errors.
    setFormattedBirthDate(new Date(userData.birthDate).toLocaleDateString('es-ES'));
  }, [userData.birthDate]);

  return (
    <div className="container mx-auto max-w-2xl p-4 md:p-8">
      <Card className="shadow-lg mb-8">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Mi Perfil</CardTitle>
          <Button variant="ghost" size="icon">
            <Settings className="h-5 w-5" />
            <span className="sr-only">Ajustes</span>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center space-y-2 pb-8 pt-4">
            <Avatar className="h-24 w-24">
              <AvatarImage src="/placeholder-user.jpg" alt={userData.name} />
              <AvatarFallback>
                <UserIcon className="h-12 w-12" />
              </AvatarFallback>
            </Avatar>
            <h2 className="text-xl font-bold">{userData.name}</h2>
            <p className="text-sm text-muted-foreground">{userData.email}</p>
          </div>

          <form>
            <div className="space-y-4 mb-8">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Datos Personales
              </h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Nombre y Apellido</Label>
                  <Input id="fullName" defaultValue={userData.fullName} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dni">DNI</Label>
                  <Input id="dni" defaultValue={userData.dni} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="birthDate">Fecha de Nacimiento</Label>
                <div className="relative">
                  <Input
                    id="birthDate"
                    placeholder="dd/mm/aaaa"
                    defaultValue={formattedBirthDate}
                  />
                  <CalendarIcon className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Datos de Contacto
              </h3>
              <div className="space-y-2">
                <Label htmlFor="address">Domicilio</Label>
                <Input id="address" defaultValue={userData.address} />
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono Celular</Label>
                  <Input id="phone" type="tel" defaultValue={userData.phone} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="landline">Teléfono Fijo</Label>
                  <Input id="landline" type="tel" defaultValue={userData.landline} />
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Datos Médicos
              </h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="medicalInsurance">Cobertura Médica</Label>
                  <Input id="medicalInsurance" defaultValue={userData.medicalInsurance} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="insuranceId">Número de Afiliado</Label>
                  <Input id="insuranceId" defaultValue={userData.insuranceId} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="bloodType">Grupo Sanguíneo</Label>
                <Input id="bloodType" defaultValue={userData.bloodType} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="preexistingConditions">Condiciones Médicas Preexistentes</Label>
                <Input id="preexistingConditions" defaultValue={userData.preexistingConditions} />
              </div>
            </div>

            <div className="pt-4">
              <Button type="submit" size="lg" className="w-full h-12 text-sm">
                <Save className="mr-2" />
                Guardar Perfil
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="shadow-lg mb-8">
        <CardHeader>
          <CardTitle>Contactos de Emergencia</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm mb-4 border-b pb-4">No has añadido contactos.</p>
          <form className="grid grid-cols-[1fr_1fr_auto] items-end gap-2">
            <div className="space-y-1">
              <Label htmlFor="contactName" className="text-xs">Nombre</Label>
              <Input id="contactName" placeholder="Ej: Mamá" />
            </div>
            <div className="space-y-1">
              <Label htmlFor="contactPhone" className="text-xs">Teléfono</Label>
              <Input id="contactPhone" type="tel" placeholder="1122334455" />
            </div>
            <Button variant="outline" size="icon" className="h-10 w-10 text-primary border-primary hover:bg-primary/10">
              <PlusCircle className="h-5 w-5" />
              <span className="sr-only">Añadir contacto</span>
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="shadow-lg mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-6 w-6 text-primary"/>
            Historial de Emergencias
          </CardTitle>
          <p className="text-sm text-muted-foreground pt-1">
            Aquí se registran los eventos de emergencia activados desde la app.
          </p>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground py-4 text-sm">
            No hay eventos de emergencia registrados.
          </p>
        </CardContent>
      </Card>
      
      <div className="pb-8">
        <Button variant="destructive" size="lg" className="w-full h-12 text-sm">
          <LogOut className="mr-2" />
          Cerrar Sesión
        </Button>
      </div>
    </div>
  );
}
