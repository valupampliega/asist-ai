'use client';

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
    emergencyContact: 'Juan Pérez',
    emergencyPhone: '600654321',
  };

  return (
    <div className="container mx-auto max-w-2xl p-4 md:p-8">
      <Card className="shadow-lg">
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

          <form className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Datos Personales
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Nombre y Apellido</Label>
                  <Input id="fullName" defaultValue={userData.fullName} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dni">DNI</Label>
                  <Input id="dni" defaultValue={userData.dni} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="birthDate">Fecha de Nacimiento</Label>
                  <div className="relative">
                    <Input id="birthDate" placeholder="dd/mm/aaaa" />
                    <CalendarIcon className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Datos de Contacto
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="address">Domicilio</Label>
                  <Input id="address" defaultValue={userData.address} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input id="phone" type="tel" defaultValue={userData.phone} />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Contacto de Emergencia
              </h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="emergencyContact">Nombre</Label>
                  <Input
                    id="emergencyContact"
                    defaultValue={userData.emergencyContact}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emergencyPhone">Teléfono</Label>
                  <Input
                    id="emergencyPhone"
                    type="tel"
                    defaultValue={userData.emergencyPhone}
                  />
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Button type="submit" size="lg" className="w-full h-12 text-base">
                <Save className="mr-2" />
                Guardar Cambios
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
