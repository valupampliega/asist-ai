import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import {
  BookOpen,
  Gamepad2,
  MessageCircle,
  User,
  HelpCircle,
  ChevronRight
} from 'lucide-react';
import { Button } from './ui/button';

const sections = [
  {
    icon: <MessageCircle className="size-6 text-primary" />,
    title: 'Asistente de Chat',
    description: 'Obtén guía paso a paso en una emergencia. Usa texto o voz.',
  },
  {
    icon: <BookOpen className="size-6 text-primary" />,
    title: 'Aprender',
    description:
      'Estudia guías de primeros auxilios con imágenes, disponibles sin conexión.',
  },
  {
    icon: <Gamepad2 className="size-6 text-primary" />,
    title: 'Gamificación',
    description:
      'Pon a prueba tus conocimientos con interactive quizzes y tutoriales.',
  },
  {
    icon: <User className="size-6 text-primary" />,
    title: 'Perfil',
    description:
      'Configura tus preferencias, como el idioma de la aplicación.',
  },
];

export function AppQuickGuide() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="cursor-pointer hover:bg-fuchsia-100 transition-colors shadow-md bg-fuchsia-50 dark:bg-fuchsia-950/20 dark:hover:bg-fuchsia-950/40">
            <CardContent className="p-4 flex items-center gap-4">
                <div className="p-2 bg-primary/10 rounded-full">
                    <HelpCircle className="size-6 text-primary" />
                </div>
                <div className="flex-1">
                    <h4 className="font-bold text-sm">Guía Rápida de la App</h4>
                    <p className="text-xs text-muted-foreground">Un recorrido visual por las funciones.</p>
                </div>
                <ChevronRight className="size-5 text-muted-foreground" />
            </CardContent>
        </Card>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold">
            Guía Rápida de la App
          </DialogTitle>
          <p className="text-center text-sm text-muted-foreground">
            Un vistazo rápido a las secciones principales de AsistAI.
          </p>
        </DialogHeader>
        <div className="space-y-4 py-4">
          {sections.map((section) => (
            <div key={section.title} className="flex items-start gap-4">
              <div className="flex-shrink-0">{section.icon}</div>
              <div>
                <h3 className="font-semibold">{section.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {section.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        <DialogClose asChild>
          <Button type="button" variant="secondary" className="w-full">
            Cerrar
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
