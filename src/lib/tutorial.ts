import type { LocalizedString } from './types';

export interface TutorialStep {
  assistantMessage: LocalizedString;
  userOptions: LocalizedString[];
  isLastStep?: boolean;
}

export const tutorialSteps: TutorialStep[] = [
  {
    assistantMessage: {
      es: '¡Hola! Soy AsistAI, tu guía en emergencias. Te enseñaré a usarme en una simulación rápida. \n\nImagina que alguien cerca tuyo se desmaya. ¿Qué información me darías?',
      en: "Hi! I'm AsistAI, your emergency guide. I'll teach you how to use me in a quick simulation. \n\nImagine someone near you faints. What information would you give me?",
    },
    userOptions: [
      { es: 'Mi amigo se desmayó.', en: 'My friend fainted.' },
      { es: 'Ayuda, alguien no responde.', en: 'Help, someone is not responding.' },
    ],
  },
  {
    assistantMessage: {
      es: "Entendido. Gracias por el aviso. Antes de seguir, necesito que hagas 3 cosas: \n\n1. Asegúrate de que el área sea segura. \n2. Toca el hombro de la persona y grítale: '¿Estás bien?'. \n3. Mira si su pecho sube y baja, indicando que respira. \n\n¿Responde o respira?",
      en: "Understood. Thanks for the heads-up. Before we continue, I need you to do 3 things: \n\n1. Make sure the area is safe. \n2. Tap the person's shoulder and shout, 'Are you okay?'. \n3. Check if their chest is rising and falling, indicating they are breathing. \n\nIs the person responding or breathing?",
    },
    userOptions: [
      { es: 'No responde, pero sí respira.', en: 'Not responding, but breathing.' },
      { es: 'No responde y no respira.', en: 'Not responding and not breathing.' },
    ],
  },
  {
    assistantMessage: {
      es: "Perfecto. Alguien que no responde pero respira necesita ayuda inmediata. \n\n**Acción 1: Llama al 107 (emergencias) o pide a alguien que llame por ti.** \n\nCuando lo hayas hecho, presiona el botón de abajo para continuar.",
      en: "Perfect. Someone who is not responding but is breathing needs immediate help. \n\n**Action 1: Call 107 (emergency services) or ask someone to call for you.** \n\nOnce you've done that, press the button below to continue.",
    },
    userOptions: [{ es: 'Ya llamé, ¿cuál es el siguiente paso?', en: "I've already called, what's the next step?" }],
  },
  {
    assistantMessage: {
      es: "Excelente. Mientras esperas la ayuda, vamos a poner a la persona en una posición segura. \n\n**Acción 2: Pon a la persona de costado.** Esto se llama 'posición de recuperación' y evita que se ahogue si vomita. \n\n¿Necesitas que te muestre una imagen de cómo hacerlo?",
      en: "Excellent. While you wait for help, let's put the person in a safe position. \n\n**Action 2: Turn the person on their side.** This is called the 'recovery position' and it prevents them from choking if they vomit. \n\nDo you need me to show you an image of how to do it?",
    },
    userOptions: [
      { es: 'Sí, muéstrame una imagen.', en: 'Yes, show me an image.' },
      { es: 'No, ya sé cómo hacerlo.', en: 'No, I already know how to do it.' },
    ],
  },
  {
    assistantMessage: {
      es: '¡Genial! Así es como se guía en una emergencia: instrucciones cortas y botones para avanzar. Has completado el tutorial. \n\nAhora estás listo para usar el asistente en una situación real. Recuerda, siempre mantén la calma y sigue mis pasos.',
      en: "Great! This is how you guide someone in an emergency: short instructions and buttons to move forward. You have completed the tutorial. \n\nNow you're ready to use the assistant in a real situation. Remember, always stay calm and follow my steps.",
    },
    userOptions: [],
    isLastStep: true,
  },
];
