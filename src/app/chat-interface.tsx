'use client';

import React, { useState, useRef, useEffect, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mic, Loader, Heart, Wind, ShieldAlert, User, Sparkles, Phone, MessageSquareWarning, Hospital } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent } from '@/components/ui/card';
import { getEmergencyInstructionsAction } from './actions';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const formSchema = z.object({
  prompt: z.string().min(1, 'Por favor describe tu emergencia.'),
});

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

const quickActions = [
    { label: 'Atragantamiento', icon: <ShieldAlert />, prompt: 'Alguien se está atragantando' },
    { label: 'RCP', icon: <Heart />, prompt: 'Cómo hacer RCP' },
    { label: 'Convulsión', icon: <Wind />, prompt: 'Alguien está teniendo una convulsión' },
    { label: 'Desmayo', icon: <User />, prompt: 'Alguien se desmayó' },
];

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isPending, startTransition] = useTransition();
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: '',
    },
  });

  const handlePrompt = (prompt: string) => {
    form.setValue('prompt', prompt);
    form.handleSubmit(onSubmit)();
  };
  
  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const userMessage: Message = { role: 'user', content: values.prompt };
    setMessages((prev) => [...prev, userMessage]);
    form.reset();

    startTransition(async () => {
      const result = await getEmergencyInstructionsAction({
        prompt: values.prompt,
      });

      if (result.success && result.data) {
        const assistantMessage: Message = {
          role: 'assistant',
          content: result.data.instructions,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
        setMessages((prev) =>
          prev.filter((msg) => msg.content !== userMessage.content)
        );
      }
    });
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  return (
    <div className="container mx-auto max-w-4xl p-4 md:p-8">
      <div className="space-y-6">
        {messages.length === 0 && (
          <Card className="overflow-hidden">
            <CardContent className="p-6">
                <div className="mb-4 flex items-center gap-3">
                    <Sparkles className="size-6 text-primary" />
                    <h2 className="font-headline text-xl font-bold">Asistente de Emergencia</h2>
                </div>
                <p className="mb-6 text-muted-foreground">
                  Describe una situación médica a continuación. Esta IA es una guía, no un sustituto del consejo médico profesional.
                </p>
                <p className="mb-4 text-center font-medium text-muted-foreground">¿Cómo puedo ayudarte?</p>
                <div className="grid grid-cols-2 gap-3">
                    {quickActions.map(action => (
                        <Button 
                            key={action.label} 
                            variant="outline" 
                            className="h-auto justify-start gap-2 p-3 text-base"
                            onClick={() => handlePrompt(action.prompt)}
                        >
                            {React.cloneElement(action.icon, {className: "size-5 text-primary"})}
                            <span>{action.label}</span>
                        </Button>
                    ))}
                </div>
                 <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="relative mt-6">
                         <FormField
                            control={form.control}
                            name="prompt"
                            render={({ field }) => (
                                <FormItem>
                                <FormControl>
                                    <Textarea
                                    placeholder="Ej: 'Alguien no responde y no respira'"
                                    className="min-h-[80px] resize-none pr-16"
                                    {...field}
                                    disabled={isPending}
                                    />
                                </FormControl>
                                <FormMessage className="absolute bottom-2 left-3" />
                                </FormItem>
                            )}
                        />
                        <Button 
                            type="submit" 
                            size="icon" 
                            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full" 
                            disabled={isPending}
                        >
                            <Mic className="size-5" />
                        </Button>
                    </form>
                </Form>
            </CardContent>
          </Card>
        )}
        
        <AnimatePresence>
        {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className={cn(message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                <CardContent className="p-4">
                  <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: message.content.replace(/\n/g, '<br />') }} />
                </CardContent>
              </Card>
            </motion.div>
        ))}
        </AnimatePresence>


        {isPending && (
            <Card className="bg-muted">
                <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                        <Loader className="size-4 animate-spin" />
                        <span className="text-sm text-muted-foreground">
                        Pensando...
                        </span>
                    </div>
                </CardContent>
            </Card>
        )}

        {messages.length > 0 && (
             <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="relative mt-6">
                     <FormField
                        control={form.control}
                        name="prompt"
                        render={({ field }) => (
                            <FormItem>
                            <FormControl>
                                <Textarea
                                placeholder="Describe tu emergencia..."
                                className="min-h-[80px] resize-none pr-16"
                                {...field}
                                disabled={isPending}
                                />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button 
                        type="submit" 
                        size="icon" 
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full" 
                        disabled={isPending}
                    >
                        <Mic className="size-5" />
                    </Button>
                </form>
            </Form>
        )}

        <Card>
            <CardContent className="p-6">
                <h3 className="mb-1 font-headline text-xl font-bold">Acciones de Emergencia</h3>
                <p className="mb-4 text-muted-foreground">Acceso rápido a servicios críticos.</p>
                <div className="space-y-3">
                    <Button className="w-full h-12 text-base" asChild>
                    <a href="tel:911">
                        <Phone className="mr-2" /> Llamar a Emergencias
                    </a>
                    </Button>
                    <Button variant="outline" className="w-full h-12 text-base" asChild>
                    <a href="sms:?&body=Estoy%20en%20una%20emergencia.%20Mi%20ubicación%20actual%20es:">
                        <MessageSquareWarning className="mr-2" /> Notificar a Contactos
                    </a>
                    </Button>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
