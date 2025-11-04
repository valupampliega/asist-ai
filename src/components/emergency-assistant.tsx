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
  RotateCcw,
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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  getEmergencyInstructionsAction,
  logEmergencyChatAction,
  textToSpeechAction,
} from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import type { Message, AssistantStep } from '@/lib/types';
import { useUser } from '@/firebase';
import { useTranslation } from '@/context/i18n-context';

const formSchema = z.object({
  prompt: z.string().min(1, 'Por favor describe tu emergencia.'),
});

const quickActions = [
  {
    labelKey: 'home.quickActions.choking',
    promptKey: 'home.prompts.choking',
    icon: <ShieldAlert />,
  },
  { labelKey: 'home.quickActions.cpr', promptKey: 'home.prompts.cpr', icon: <HeartPulse /> },
  {
    labelKey: 'home.quickActions.seizure',
    promptKey: 'home.prompts.seizure',
    icon: <Zap />,
  },
  { labelKey: 'home.quickActions.fainting', promptKey: 'home.prompts.fainting', icon: <UserRound /> },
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
  const { t, language } = useTranslation();
  const [isPending, startTransition] = useTransition();
  const [audioState, setAudioState] = useState<AudioState>({});
  const [isListening, setIsListening] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const { toast } = useToast();
  const logIdRef = useRef<string | null>(null);

  const [currentAssistantStep, setCurrentAssistantStep] =
    useState<AssistantStep | null>(null);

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

  const processNewMessage = (
    prompt: string,
    isInitialMessage: boolean = false
  ) => {
    const userMessage: Message = { role: 'user', content: prompt };
    
    const messageHistory = isInitialMessage ? [] : messages;
    setMessages([...messageHistory, userMessage]);

    if (isInitialMessage) {
      form.reset();
      logIdRef.current = null; 
    }
    setCurrentAssistantStep(null);

    startTransition(async () => {
      const fullHistory = [...messageHistory, userMessage];

      if (isInitialMessage && user) {
        try {
          const logResult = await logEmergencyChatAction({
            userId: user.uid,
            initialPrompt: prompt,
            chatHistory: fullHistory,
          });
          if (logResult.success && logResult.logId) {
            logIdRef.current = logResult.logId;
          } else {
            console.error('Failed to create chat log:', logResult.error);
          }
        } catch (e) {
          console.error('Error creating chat log:', e);
        }
      }
      
      const result = await getEmergencyInstructionsAction({
        emergencyDescription: prompt,
        history: isInitialMessage ? [] : messageHistory,
        language: language,
      });

      if (result.success && result.data) {
        const assistantMessage: Message = {
          role: 'assistant',
          content: result.data.instruction,
        };
        const updatedMessages = [...fullHistory, assistantMessage];
        setMessages(updatedMessages);
        setCurrentAssistantStep(result.data);
        
        if (user && logIdRef.current) {
          logEmergencyChatAction({
            userId: user.uid,
            logId: logIdRef.current,
            chatHistory: updatedMessages,
          }).catch(e => console.error("Failed to update chat log:", e));
        }

      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description:
            result.error || 'El asistente no pudo procesar tu solicitud.',
        });
        setMessages((prev) => prev.slice(0, -1));
      }
    });
  };

  const handleQuickAction = (promptKey: string) => {
    processNewMessage(t(promptKey), true);
  };

  const handleOptionClick = (option: string) => {
    processNewMessage(option, false);
  };

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    processNewMessage(values.prompt, true);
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
    recognition.lang = language === 'es' ? 'es-AR' : 'en-US';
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

  const resetChat = () => {
    setMessages([]);
    setCurrentAssistantStep(null);
    logIdRef.current = null;
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, currentAssistantStep, isPending]);

  useEffect(() => {
    return () => {
      stopAllAudio();
      recognitionRef.current?.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Card className="flex h-full flex-col shadow-lg overflow-hidden">
        {messages.length > 0 ? (
          <>
            <CardHeader className="p-4 border-b">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-bold flex items-center gap-2">
                        <AssistantIcon />
                        {t('home.assistantTitle')}
                    </CardTitle>
                    <Button variant="ghost" size="icon" onClick={resetChat}>
                        <RotateCcw className="h-4 w-4" />
                        <span className="sr-only">{t('home.startOver')}</span>
                    </Button>
                </div>
            </CardHeader>
            <CardContent className="flex flex-col flex-1 p-0">
                <div
                    ref={chatContainerRef}
                    className="flex-1 space-y-4 overflow-y-auto no-scrollbar p-4"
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
                                        'shadow-md',
                                        message.role === 'user' ? 'bg-card' : 'bg-secondary'
                                    )}
                                >
                                    <CardContent className="p-4 flex items-start gap-3">
                                        {message.role === 'user' && (
                                            <UserRound className="flex-shrink-0 text-primary mt-1" />
                                        )}
                                        {message.role === 'assistant' && <AssistantIcon />}
                                        <div
                                            className="prose prose-sm dark:prose-invert max-w-none pt-1 flex-1 text-foreground"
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
                                                onClick={() =>
                                                    handlePlayAudio(message.content, index)
                                                }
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
                            <Card className="bg-muted shadow-md">
                                <CardContent className="p-4">
                                    <div className="flex items-center gap-3">
                                        <AssistantIcon />
                                        <Loader className="size-4 animate-spin" />
                                        <span className="text-sm text-muted-foreground">
                                            {t('home.thinking')}
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    )}
                </div>

                <div className="mt-auto p-4 border-t bg-background/95 backdrop-blur-sm">
                    <AnimatePresence>
                        {currentAssistantStep && !currentAssistantStep.isFinalStep && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="mb-4"
                            >
                                <div className="flex flex-col gap-2">
                                    {currentAssistantStep.options.map((option, index) => (
                                        <Button
                                            key={index}
                                            variant="accent"
                                            className="h-auto py-2 px-3 text-sm justify-center"
                                            onClick={() => handleOptionClick(option)}
                                        >
                                            {option}
                                        </Button>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)}>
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
                                                            ? t('home.listening')
                                                            : t('home.promptPlaceholder')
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
                                                    isListening
                                                        ? 'bg-destructive hover:bg-destructive/90'
                                                        : ''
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
                </div>
            </CardContent>
            </>
        ) : (
            <CardContent className="flex flex-col flex-1 p-0 justify-center">
                 <div className="text-center p-4">
                    <div className="mb-4 flex items-center justify-center gap-3">
                        <AssistantIcon />
                        <h2 className="font-headline text-2xl font-bold">
                            {t('home.assistantTitle')}
                        </h2>
                    </div>
                    <p className="mb-6 text-sm text-muted-foreground">
                        {t('home.assistantDescription')}
                    </p>
                    <p className="mb-4 font-medium text-muted-foreground text-sm">
                        {t('home.howCanIHelp')}
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                        {quickActions.map((action) => (
                            <Button
                                key={action.labelKey}
                                variant="outline"
                                className="h-auto items-center justify-start gap-2 p-3 text-sm"
                                onClick={() => handleQuickAction(action.promptKey)}
                                disabled={isPending}
                            >
                                {React.cloneElement(action.icon, {
                                    className: 'size-5 text-primary flex-shrink-0',
                                })}
                                <span className="truncate">{t(action.labelKey)}</span>
                            </Button>
                        ))}
                    </div>
                </div>
                <div className="p-4 border-t mt-auto">
                <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)}>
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
                                                            ? t('home.listening')
                                                            : t('home.promptPlaceholder')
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
                                                    isListening
                                                        ? 'bg-destructive hover:bg-destructive/90'
                                                        : ''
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
                </div>
            </CardContent>
        )}
    </Card>
  );
}
