import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

const emergencyContacts = [
  { name: 'Jane Doe', relation: 'Esposa', phone: '(555) 123-4567' },
  { name: 'Dr. Smith', relation: 'Médico', phone: '(555) 987-6543' },
  { name: 'John Doe', relation: 'Padre', phone: '(555) 867-5309' },
];

const eventLogs = [
  {
    event: 'Asistencia por Atragantamiento',
    date: '2024-07-15 14:30',
    location: '123 Main St, Anytown, USA',
  },
  {
    event: 'Guía de RCP',
    date: '2024-06-22 09:15',
    location: '456 Oak Ave, Anytown, USA',
  },
  {
    event: 'Protocolo de Convulsiones',
    date: '2024-05-10 18:45',
    location: '789 Pine Ln, Anytown, USA',
  },
];

export default function ProfilePage() {
  return (
    <div className="container mx-auto max-w-4xl p-4 md:p-8">
      <header className="mb-8">
        <h1 className="font-headline text-4xl font-bold tracking-tight">
          Perfil de Usuario
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Administra tu información personal, contactos de emergencia y configuración.
        </p>
      </header>

      <Tabs defaultValue="personal" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="personal">Personal y Médico</TabsTrigger>
          <TabsTrigger value="contacts">Contactos</TabsTrigger>
          <TabsTrigger value="logs">Registro</TabsTrigger>
        </TabsList>

        <TabsContent value="personal">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Información Personal y Médica</CardTitle>
              <CardDescription>
                Esta información puede ser vital en una emergencia. Mantenla actualizada.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre Completo</Label>
                  <Input id="name" defaultValue="John Appleseed" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dob">Fecha de Nacimiento</Label>
                  <Input id="dob" type="date" defaultValue="1990-01-01" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="allergies">Alergias</Label>
                <Input
                  id="allergies"
                  defaultValue="Maní, Penicilina"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="conditions">Condiciones Médicas</Label>
                <Input id="conditions" defaultValue="Asma" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="medications">Medicamentos Actuales</Label>
                <Input id="medications" defaultValue="Inhalador de Albuterol" />
              </div>
              <div className="pt-2">
                <Button>Guardar Cambios</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contacts">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Contactos de Emergencia</CardTitle>
              <CardDescription>
                Personas a notificar en caso de una emergencia.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {emergencyContacts.map((contact, index) => (
                  <div key={index} className="flex items-center justify-between rounded-lg border p-3">
                    <div>
                      <p className="font-medium">{contact.name} <Badge variant="secondary" className="ml-2">{contact.relation}</Badge></p>
                      <p className="text-sm text-muted-foreground">{contact.phone}</p>
                    </div>
                    <Button variant="ghost" size="sm">Editar</Button>
                  </div>
                ))}
              </div>
              <Button className="mt-6">Añadir Contacto</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Registro de Eventos de Emergencia</CardTitle>
              <CardDescription>
                Un historial de eventos de emergencia donde se utilizó AsistAI.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px]">
                <div className="space-y-4">
                  {eventLogs.map((log, index) => (
                    <div key={index}>
                      <div className="space-y-1">
                        <p className="font-medium">{log.event}</p>
                        <p className="text-sm text-muted-foreground">{log.date}</p>
                        <p className="text-xs text-muted-foreground">{log.location}</p>
                      </div>
                      {index < eventLogs.length - 1 && <Separator className="mt-4" />}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
