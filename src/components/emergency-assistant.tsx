'use client';

import React, { useState, useRef, useEffect, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Mic,
  Loader,
  HeartPulse,
  Zap,
  ShieldAlert,
  UserRound,
  Volume2,
  Pause,
  LoaderCircle,
  Send,
  ArrowRight,
} from 'lucide-react';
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
import {
  getEmergencyInstructionsAction,
  logEmergencyChatAction,
  textToSpeechAction,
} from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import type { Message } from '@/lib/types';
import { useUser } from '@/firebase';

const formSchema = z.object({
  prompt: z.string().min(1, 'Por favor describe tu emergencia.'),
});

const quickActions = [
  {
    label: 'Atragantamiento',
    icon: <ShieldAlert />,
    prompt: 'Alguien se está atragantando',
  },
  { label: 'RCP', icon: <HeartPulse />, prompt: 'Cómo hacer RCP' },
  {
    label: 'Convulsión',
    icon: <Zap />,
    prompt: 'Alguien está teniendo una convulsión',
  },
  { label: 'Desmayo', icon: <UserRound />, prompt: 'Alguien se desmayó' },
];

interface EmergencyAssistantProps {
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
}

interface AudioState {
  [key: number]: {
    loading: boolean;
    audio: HTMLAudioElement | null;
    playing: boolean;
  };
}

const AssistantIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 4L13.8492 9.15076L19 11L13.8492 12.8492L12 18L10.1508 12.8492L5 11L10.1508 9.15076L12 4Z"
      stroke="hsl(var(--primary))"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M18 6L17 8"
      stroke="hsl(var(--primary))"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7 17L6 19"
      stroke="hsl(var(--primary))"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export function EmergencyAssistant({
  messages,
  setMessages,
}: EmergencyAssistantProps) {
  const { user } = useUser();
  const [isPending, startTransition] = useTransition();
  const [audioState, setAudioState] = useState<AudioState>({});
  const [isListening, setIsListening] = useState(false);
  const [logId, setLogId] = useState<string | null>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const { toast } = useToast();

  const [assistantSteps, setAssistantSteps] = useState<string[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: '',
    },
  });

  const stopAllAudio = (exceptIndex: number = -1) => {
    Object.keys(audioState).forEach((key) => {
      const index = parseInt(key, 10);
      if (index !== exceptIndex && audioState[index]?.playing) {
        audioState[index].audio?.pause();
        audioState[index].audio!.currentTime = 0;
        setAudioState((prev) => ({
          ...prev,
          [index]: { ...prev[index], playing: false },
        }));
      }
    });
  };

  const processNewMessage = (prompt: string) => {
    const userMessage: Message = { role: 'user', content: prompt };
    const currentMessages = [...messages, userMessage];
    setMessages(currentMessages);
    form.reset();
    setAssistantSteps([]);
    setCurrentStepIndex(0);

    startTransition(async () => {
      let currentLogId = logId;
      if (user && !logId) {
        const logResult = await logEmergencyChatAction({
          userId: user.uid,
          initialPrompt: prompt,
        });
        if (logResult.success && logResult.logId) {
          currentLogId = logResult.logId;
          setLogId(currentLogId);
        } else {
          console.error('Failed to create log:', logResult.error);
        }
      }

      const result = await getEmergencyInstructionsAction({
        emergencyDescription: prompt,
      });

      if (result.success && result.data) {
        // Split the instructions into steps
        const steps = result.data.instructions.split(/\n|\\n/).filter(s => s.trim().length > 0);
        setAssistantSteps(steps);

        // Add only the first step as a message
        if (steps.length > 0) {
            const firstStepMessage: Message = { role: 'assistant', content: steps[0] };
            const finalMessages = [...currentMessages, firstStepMessage];
            setMessages(finalMessages);

            if (user && currentLogId) {
                await logEmergencyChatAction({
                  userId: user.uid,
                  logId: currentLogId,
                  chatHistory: finalMessages,
                });
              }
        }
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

  const handleNextStep = () => {
    if (currentStepIndex < assistantSteps.length - 1) {
        const nextStepIndex = currentStepIndex + 1;
        const nextStepContent = assistantSteps[nextStepIndex];
        const nextStepMessage: Message = { role: 'assistant', content: nextStepContent };

        const updatedHistory = [...messages, nextStepMessage];
        setMessages(updatedHistory);
        setCurrentStepIndex(nextStepIndex);
        
        if (user && logId) {
            logEmergencyChatAction({
              userId: user.uid,
              logId: logId,
              chatHistory: updatedHistory,
            });
        }
    }
  };

  const handleQuickAction = (prompt: string) => {
    processNewMessage(prompt);
  };

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    processNewMessage(values.prompt);
  };

  const handlePlayAudio = async (text: string, index: number) => {
    stopAllAudio(index);
    const currentAudioState = audioState[index];

    if (currentAudioState?.audio) {
      const audio = currentAudioState.audio;
      if (currentAudioState.playing) {
        audio.pause();
        setAudioState((prev) => ({
          ...prev,
          [index]: { ...prev[index], playing: false },
        }));
      } else {
        audio.play();
        setAudioState((prev) => ({
          ...prev,
          [index]: { ...prev[index], playing: true },
        }));
      }
      return;
    }

    setAudioState((prev) => ({
      ...prev,
      [index]: { loading: true, audio: null, playing: false },
    }));

    const result = await textToSpeechAction({ text });

    if (result.success && result.data) {
      const newAudio = new Audio(result.data.audio);
      newAudio.onended = () => {
        setAudioState((prev) => ({
          ...prev,
          [index]: { ...prev[index], playing: false, audio: newAudio },
        }));
      };
      newAudio.play();
      setAudioState((prev) => ({
        ...prev,
        [index]: { loading: false, audio: newAudio, playing: true },
      }));
    } else {
      toast({
        variant: 'destructive',
        title: 'Error de audio',
        description: result.error,
      });
      setAudioState((prev) => ({
        ...prev,
        [index]: { loading: false, audio: null, playing: false },
      }));
    }
  };

  const handleVoiceInput = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({
        variant: 'destructive',
        title: 'Navegador no compatible',
        description: 'La función de voz no es compatible con tu navegador.',
      });
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'es-AR';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognitionRef.current = recognition;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      toast({
        variant: 'destructive',
        title: 'Error de voz',
        description: 'No se pudo iniciar el reconocimiento de voz.',
      });
      setIsListening(false);
    };

    recognition.onresult = (event) => {
      const speechResult = event.results[0][0].transcript;
      form.setValue('prompt', speechResult);
    };

    recognition.start();
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, assistantSteps]);

  useEffect(() => {
    return () => {
      stopAllAudio();
      recognitionRef.current?.stop();
    };
  }, []);
  
  const isGuideActive = assistantSteps.length > 0;
  const isGuideFinished = currentStepIndex >= assistantSteps.length - 1;

  return (
    <div className="flex h-full flex-col">
      {messages.length === 0 ? (
        <Card className="overflow-hidden shadow-lg">
          <CardContent className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <AssistantIcon />
              <h2 className="font-headline text-2xl font-bold">
                Asistente de Emergencia
              </h2>
            </div>
            <p className="mb-6 text-sm text-muted-foreground">
              Describe una situación médica a continuación. Esta IA es una guía,
              no un sustituto del consejo médico profesional.
            </p>
            <p className="mb-4 text-center font-medium text-muted-foreground text-sm">
              ¿Cómo puedo ayudarte?
            </p>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action) => (
                <Button
                  key={action.label}
                  variant="outline"
                  className="h-auto items-center justify-start gap-2 p-3 text-sm"
                  onClick={() => handleQuickAction(action.prompt)}
                  disabled={isPending}
                >
                  {React.cloneElement(action.icon, {
                    className: 'size-5 text-primary flex-shrink-0',
                  })}
                  <span className="truncate text-left">{action.label}</span>
                </Button>
              ))}
            </div>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="mt-8">
                <FormField
                  control={form.control}
                  name="prompt"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex-grow flex items-end p-2 rounded-2xl border bg-background">
                        <FormControl>
                          <Textarea
                            placeholder={
                              isListening
                                ? 'Escuchando...'
                                : "Ej: 'Alguien no responde y no respira'"
                            }
                            className="flex-grow resize-none border-none focus-visible:ring-0 focus-visible:ring-offset-0 bg-transparent max-h-[96px] p-0 text-base"
                            {...field}
                            disabled={isPending}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                form.handleSubmit(onSubmit)();
                              }
                            }}
                          />
                        </FormControl>
                        <Button
                          type={field.value ? 'submit' : 'button'}
                          size="icon"
                          className={cn(
                            'w-11 h-11 rounded-full flex-shrink-0',
                            isListening ? 'bg-destructive hover:bg-destructive/90' : ''
                          )}
                          onClick={!field.value ? handleVoiceInput : undefined}
                          disabled={isPending}
                        >
                          {isListening ? (
                            <Pause className="size-5" />
                          ) : field.value ? (
                            <Send className="size-5" />
                          ) : (
                            <Mic className="size-5" />
                          )}
                        </Button>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </form>
            </Form>
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-1 flex-col">
          <div
            ref={chatContainerRef}
            className="flex-1 space-y-4 overflow-y-auto no-scrollbar pb-4 pr-2"
          >
            <AnimatePresence>
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card
                    className={cn(
                      'shadow-lg',
                      message.role === 'user' ? 'bg-muted' : 'bg-secondary'
                    )}
                  >
                    <CardContent className="p-4 flex items-start gap-3">
                      {message.role === 'user' && (
                        <UserRound className="flex-shrink-0 text-primary mt-1" />
                      )}
                      {message.role === 'assistant' && <AssistantIcon />}
                      <div
                        className={cn(
                          'prose prose-sm dark:prose-invert max-w-none pt-1 flex-1',
                          message.role === 'user'
                            ? 'text-foreground'
                            : 'text-secondary-foreground'
                        )}
                        dangerouslySetInnerHTML={{
                          __html: message.content
                            .replace(/\n/g, '<br />')
                            .replace(/\\n/g, '<br />'),
                        }}
                      />
                      {message.role === 'assistant' && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-muted-foreground w-8 h-8"
                          onClick={() => handlePlayAudio(message.content, index)}
                          disabled={audioState[index]?.loading}
                        >
                          {audioState[index]?.loading ? (
                            <LoaderCircle className="size-4 animate-spin" />
                          ) : audioState[index]?.playing ? (
                            <Pause className="size-4" />
                          ) : (
                            <Volume2 className="size-4" />
                          )}
                          <span className="sr-only">Leer en voz alta</span>
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
            {isPending && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="bg-muted shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <AssistantIcon />
                      <Loader className="size-4 animate-spin" />
                      <span className="text-sm text-muted-foreground">
                        Pensando...
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
          <div className="mt-auto pt-4">
            {isGuideActive ? (
                <div className="space-y-3">
                    <div className="text-center text-sm font-medium text-muted-foreground">
                        Paso {currentStepIndex + 1} de {assistantSteps.length}
                    </div>
                    {!isGuideFinished && (
                        <Button className="w-full h-12 text-base" onClick={handleNextStep}>
                            Siguiente Paso <ArrowRight className="ml-2" />
                        </Button>
                    )}
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => {
                        setMessages([]);
                        setAssistantSteps([]);
                        setCurrentStepIndex(0);
                        setLogId(null);
                      }}
                    >
                      Empezar de Nuevo
                    </Button>
                </div>
            ) : (
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <FormField
                    control={form.control}
                    name="prompt"
                    render={({ field }) => (
                        <FormItem>
                        <div className="flex-grow flex items-end p-2 rounded-2xl border bg-background shadow-lg">
                            <FormControl>
                            <Textarea
                                placeholder={
                                isListening ? 'Escuchando...' : 'Describe tu emergencia...'
                                }
                                className="flex-grow resize-none border-none focus-visible:ring-0 focus-visible:ring-offset-0 bg-transparent max-h-[96px] p-0 text-base"
                                {...field}
                                disabled={isPending}
                                onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    form.handleSubmit(onSubmit)();
                                }
                                }}
                            />
                            </FormControl>
                            <Button
                            type={field.value ? 'submit' : 'button'}
                            size="icon"
                            className={cn(
                                'w-11 h-11 rounded-full flex-shrink-0',
                                isListening ? 'bg-destructive hover:bg-destructive/90' : ''
                            )}
                            onClick={!field.value ? handleVoiceInput : undefined}
                            disabled={isPending}
                            >
                            {isListening ? (
                                <Pause className="size-5" />
                            ) : field.value ? (
                                <Send className="size-5" />
                            ) : (
                                <Mic className="size-5" />
                            )}
                            </Button>
                        </div>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </form>
                </Form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
