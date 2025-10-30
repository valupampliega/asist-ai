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
  { name: 'Jane Doe', relation: 'Spouse', phone: '(555) 123-4567' },
  { name: 'Dr. Smith', relation: 'Doctor', phone: '(555) 987-6543' },
  { name: 'John Doe', relation: 'Father', phone: '(555) 867-5309' },
];

const eventLogs = [
  {
    event: 'Choking Assistance',
    date: '2024-07-15 14:30',
    location: '123 Main St, Anytown, USA',
  },
  {
    event: 'CPR Guidance',
    date: '2024-06-22 09:15',
    location: '456 Oak Ave, Anytown, USA',
  },
  {
    event: 'Seizure Protocol',
    date: '2024-05-10 18:45',
    location: '789 Pine Ln, Anytown, USA',
  },
];

export default function ProfilePage() {
  return (
    <div className="container mx-auto max-w-4xl p-4 md:p-8">
      <header className="mb-8">
        <h1 className="font-headline text-4xl font-bold tracking-tight">
          User Profile
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Manage your personal information, emergency contacts, and settings.
        </p>
      </header>

      <Tabs defaultValue="personal" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="personal">Personal & Medical</TabsTrigger>
          <TabsTrigger value="contacts">Emergency Contacts</TabsTrigger>
          <TabsTrigger value="logs">Event Log</TabsTrigger>
        </TabsList>

        <TabsContent value="personal">
          <Card>
            <CardHeader>
              <CardTitle>Personal & Medical Information</CardTitle>
              <CardDescription>
                This information can be vital in an emergency. Keep it up to
                date.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" defaultValue="John Appleseed" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dob">Date of Birth</Label>
                  <Input id="dob" type="date" defaultValue="1990-01-01" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="allergies">Allergies</Label>
                <Input
                  id="allergies"
                  defaultValue="Peanuts, Penicillin"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="conditions">Medical Conditions</Label>
                <Input id="conditions" defaultValue="Asthma" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="medications">Current Medications</Label>
                <Input id="medications" defaultValue="Albuterol Inhaler" />
              </div>
              <div className="pt-2">
                <Button>Save Changes</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contacts">
          <Card>
            <CardHeader>
              <CardTitle>Emergency Contacts</CardTitle>
              <CardDescription>
                People to notify in case of an emergency.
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
                    <Button variant="ghost" size="sm">Edit</Button>
                  </div>
                ))}
              </div>
              <Button className="mt-6">Add New Contact</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs">
          <Card>
            <CardHeader>
              <CardTitle>Emergency Event Log</CardTitle>
              <CardDescription>
                A history of emergency events where AsistAI was used.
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
