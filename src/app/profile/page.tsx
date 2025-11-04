'use client';

import { useState, useEffect } from 'react';
import { useForm, useFieldArray, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  updateUserProfile,
  addEmergencyContact,
  removeEmergencyContact,
} from '@/lib/firestore';
import type { UserProfile, EmergencyContact, EmergencyChatLog } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import {
  Save,
  Settings,
  User as UserIcon,
  PlusCircle,
  History,
  LogOut,
  Trash2,
  Loader2,
  ChevronRight,
} from 'lucide-react';
import {
  useUser,
  useAuth,
  useDoc,
  useFirestore,
  useMemoFirebase,
  useCollection,
  WithId,
} from '@/firebase';
import { doc, collection, orderBy, query } from 'firebase/firestore';
import type { UserProgress } from '@/lib/types';
import Link from 'next/link';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { SettingsDialog } from '@/components/settings-dialog';

const profileSchema = z.object({
  profile: z.object({
    fullName: z.string().min(1, 'El nombre es requerido'),
    dni: z.string(),
    dateOfBirth: z.string(),
    address: z.string(),
    mobilePhone: z.string(),
    landlinePhone: z.string(),
    healthInsurance: z.string(),
    insuranceMemberId: z.string(),
    bloodType: z.string(),
    preExistingCondition: z.string(),
  }),
  emergencyContacts: z.array(
    z.object({
      id: z.string().optional(),
      name: z.string().min(1, 'El nombre es requerido'),
      phone: z.string().min(1, 'El teléfono es requerido'),
    })
  ),
});

type ProfileFormData = z.infer<typeof profileSchema>;

const newContactSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  phone: z.string().min(1, 'El teléfono es requerido'),
});
type NewContactFormData = z.infer<typeof newContactSchema>;

export default function ProfilePage() {
  const { user, isUserLoading: isAuthLoading } = useUser();
  const firestore = useFirestore();
  const auth = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const userProgressRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'userProgress', user.uid);
  }, [firestore, user]);

  const { data: userProgress, isLoading: isProfileLoading } =
    useDoc<UserProgress>(userProgressRef);

  const emergencyLogsQuery = useMemoFirebase(() => {
    if (!user) return null;
    const logsCollectionRef = collection(
      firestore,
      'userProgress',
      user.uid,
      'emergencyChatLogs'
    );
    return query(logsCollectionRef, orderBy('startedAt', 'desc'));
  }, [firestore, user]);

  const {
    data: emergencyLogs,
    isLoading: areLogsLoading,
  } = useCollection<WithId<EmergencyChatLog>>(emergencyLogsQuery);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      profile: { fullName: '' },
      emergencyContacts: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'emergencyContacts',
  });

  const {
    register: registerNewContact,
    handleSubmit: handleSubmitNewContact,
    reset: resetNewContact,
    formState: { errors: newContactErrors },
  } = useForm<NewContactFormData>({
    resolver: zodResolver(newContactSchema),
  });

  useEffect(() => {
    if (userProgress) {
      const profileData = userProgress.profile || {};
      const emergencyContactsData = userProgress.emergencyContacts || [];

      reset({
        profile: {
          fullName: profileData.fullName || '',
          dni: profileData.dni || '',
          dateOfBirth: profileData.dateOfBirth || '',
          address: profileData.address || '',
          mobilePhone: profileData.mobilePhone || '',
          landlinePhone: profileData.landlinePhone || '',
          healthInsurance: profileData.healthInsurance || '',
          insuranceMemberId: profileData.insuranceMemberId || '',
          bloodType: profileData.bloodType || '',
          preExistingCondition: profileData.preExistingCondition || '',
        },
        emergencyContacts: emergencyContactsData,
      });
    }
  }, [userProgress, reset]);

  const handleProfileSave: SubmitHandler<ProfileFormData> = async (data) => {
    if (!user) return;
    setIsSaving(true);
    try {
      await updateUserProfile(user.uid, data.profile);
      toast({
        title: 'Perfil guardado',
        description: 'Tu información ha sido actualizada correctamente.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error al guardar',
        description: 'No se pudo actualizar tu perfil. Inténtalo de nuevo.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddContact: SubmitHandler<NewContactFormData> = async (data) => {
    if (!user) return;
    const newContact: EmergencyContact = { name: data.name, phone: data.phone };
    try {
      await addEmergencyContact(user.uid, newContact);
      // append(newContact); // Firestore listener will handle the UI update
      resetNewContact({ name: '', phone: '' });
      toast({
        title: 'Contacto añadido',
        description: `${data.name} ha sido añadido a tus contactos de emergencia.`,
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error al añadir contacto',
        description: 'No se pudo añadir el contacto. Inténtalo de nuevo.',
      });
    }
  };

  const handleRemoveContact = async (index: number) => {
    if (!user) return;
    const contactToRemove = fields[index];
    try {
      await removeEmergencyContact(
        user.uid,
        contactToRemove as EmergencyContact
      );
      // remove(index); // Firestore listener will handle the UI update
      toast({
        title: 'Contacto eliminado',
        description: `${contactToRemove.name} ha sido eliminado de tus contactos de emergencia.`,
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error al eliminar contacto',
        description: 'No se pudo eliminar el contacto. Inténtalo de nuevo.',
      });
    }
  };

  const userName =
    userProgress?.profile?.fullName?.split(' ')[0] ||
    user?.displayName?.split(' ')[0] ||
    'Valentina';

  if (isAuthLoading || isProfileLoading) {
    return (
      <div className="container mx-auto max-w-2xl p-4 md:p-8 flex justify-center items-center h-[80vh]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <>
    <div className="container mx-auto max-w-2xl p-4 md:p-8 pb-24 md:pb-8">
      <Card className="shadow-lg mb-8">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-2xl">Mi Perfil</CardTitle>
          <Button variant="ghost" size="icon" onClick={() => setIsSettingsOpen(true)}>
            <Settings className="h-5 w-5" />
            <span className="sr-only">Ajustes</span>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center space-y-2 pb-8 pt-4">
            <Avatar className="h-24 w-24">
              <AvatarImage src={user?.photoURL || ''} alt={userName} />
              <AvatarFallback>
                <UserIcon className="h-12 w-12" />
              </AvatarFallback>
            </Avatar>
            <h2 className="text-xl font-bold">{userName}</h2>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
          </div>

          <form onSubmit={handleSubmit(handleProfileSave)}>
            <div className="space-y-4 mb-8">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Datos Personales
              </h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Nombre y Apellido</Label>
                  <Input id="fullName" {...register('profile.fullName')} />
                  {errors.profile?.fullName && (
                    <p className="text-destructive text-xs">
                      {errors.profile.fullName.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dni">DNI</Label>
                  <Input id="dni" {...register('profile.dni')} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">Fecha de Nacimiento</Label>
                <div className="relative">
                  <Input
                    id="dateOfBirth"
                    type="date"
                    {...register('profile.dateOfBirth')}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Datos de Contacto
              </h3>
              <div className="space-y-2">
                <Label htmlFor="address">Domicilio</Label>
                <Input id="address" {...register('profile.address')} />
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="mobilePhone">Teléfono Celular</Label>
                  <Input
                    id="mobilePhone"
                    type="tel"
                    {...register('profile.mobilePhone')}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="landlinePhone">Teléfono Fijo</Label>
                  <Input
                    id="landlinePhone"
                    type="tel"
                    {...register('profile.landlinePhone')}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Datos Médicos
              </h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="healthInsurance">Cobertura Médica</Label>
                  <Input
                    id="healthInsurance"
                    {...register('profile.healthInsurance')}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="insuranceMemberId">Número de Afiliado</Label>
                  <Input
                    id="insuranceMemberId"
                    {...register('profile.insuranceMemberId')}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="bloodType">Grupo Sanguíneo</Label>
                <Input id="bloodType" {...register('profile.bloodType')} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="preExistingCondition">
                  Condiciones Médicas Preexistentes
                </Label>
                <Input
                  id="preExistingCondition"
                  {...register('profile.preExistingCondition')}
                />
              </div>
            </div>

            <div className="pt-4">
              <Button
                type="submit"
                size="lg"
                className="w-full h-12 text-sm"
                disabled={isSaving}
              >
                {isSaving ? (
                  <Loader2 className="mr-2 animate-spin" />
                ) : (
                  <Save className="mr-2" />
                )}
                {isSaving ? 'Guardando...' : 'Guardar Perfil'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="shadow-lg mb-8">
        <CardHeader>
          <CardTitle className="text-xl">Contactos de Emergencia</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {fields.length > 0 ? (
              fields.map((contact, index) => (
                <div
                  key={contact.id}
                  className="flex items-center justify-between p-2 rounded-md border"
                >
                  <div>
                    <p className="font-medium text-sm">{contact.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {contact.phone}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveContact(index)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-sm text-center py-2">
                No has añadido contactos.
              </p>
            )}
          </div>

          <form
            onSubmit={handleSubmitNewContact(handleAddContact)}
            className="grid grid-cols-[1fr_1fr_auto] items-end gap-2 mt-6 pt-4 border-t"
          >
            <div className="space-y-1">
              <Label htmlFor="contactName" className="text-xs">
                Nombre
              </Label>
              <Input
                id="contactName"
                placeholder="Ej: Mamá"
                {...registerNewContact('name')}
                className="text-sm"
              />
              {newContactErrors.name && (
                <p className="text-destructive text-xs">
                  {newContactErrors.name.message}
                </p>
              )}
            </div>
            <div className="space-y-1">
              <Label htmlFor="contactPhone" className="text-xs">
                Teléfono
              </Label>
              <Input
                id="contactPhone"
                type="tel"
                placeholder="1122334455"
                {...registerNewContact('phone')}
                className="text-sm"
              />
              {newContactErrors.phone && (
                <p className="text-destructive text-xs">
                  {newContactErrors.phone.message}
                </p>
              )}
            </div>
            <Button
              type="submit"
              variant="outline"
              size="icon"
              className="h-10 w-10 text-primary border-primary hover:bg-primary/10"
            >
              <PlusCircle className="h-5 w-5" />
              <span className="sr-only">Añadir contacto</span>
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="shadow-lg mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <History className="h-6 w-6 text-primary" />
            Historial de Emergencias
          </CardTitle>
          <p className="text-sm text-muted-foreground pt-1">
            Aquí se registran los eventos de emergencia activados desde la app.
          </p>
        </CardHeader>
        <CardContent>
          {areLogsLoading ? (
            <div className="flex justify-center items-center py-4">
              <Loader2 className="animate-spin text-primary" />
            </div>
          ) : emergencyLogs && emergencyLogs.length > 0 ? (
            <div className="space-y-2">
              {emergencyLogs.map((log) => (
                <Link
                  href={`/profile/history/${log.id}`}
                  key={log.id}
                  className="block p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold text-sm truncate max-w-[200px] md:max-w-md">
                        {log.initialPrompt}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {format(
                          log.startedAt.toDate(),
                          "d 'de' MMMM, yyyy 'a las' HH:mm",
                          { locale: es }
                        )}
                      </p>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-4 text-sm">
              No hay eventos de emergencia registrados.
            </p>
          )}
        </CardContent>
      </Card>

      <div>
        <Button
          variant="destructive"
          size="lg"
          className="w-full h-12 text-sm"
          onClick={() => auth.signOut()}
        >
          <LogOut className="mr-2" />
          Cerrar Sesión
        </Button>
      </div>
    </div>
    <SettingsDialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen} />
    </>
  );
}
