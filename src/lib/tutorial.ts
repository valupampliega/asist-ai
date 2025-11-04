export interface TutorialStep {
    assistantMessage: string;
    userOptions: string[];
    isLastStep?: boolean;
}
  
export const tutorialSteps: TutorialStep[] = [
    {
      assistantMessage: "¡Hola! Soy AsistAI, tu guía en emergencias. Te enseñaré a usarme en una simulación rápida. \n\nImagina que alguien cerca tuyo se desmaya. ¿Qué información me darías?",
      userOptions: [
        "Mi amigo se desmayó.",
        "Ayuda, alguien no responde.",
      ]
    },
    {
      assistantMessage: "Entendido. Gracias por el aviso. Antes de seguir, necesito que hagas 3 cosas: \n\n1. Asegúrate de que el área sea segura. \n2. Toca el hombro de la persona y grítale: '¿Estás bien?'. \n3. Mira si su pecho sube y baja, indicando que respira. \n\n¿Responde o respira?",
      userOptions: [
        "No responde, pero sí respira.",
        "No responde y no respira."
      ]
    },
    {
        assistantMessage: "Perfecto. Alguien que no responde pero respira necesita ayuda inmediata. \n\n**Acción 1: Llama al 107 (emergencias) o pide a alguien que llame por ti.** \n\nCuando lo hayas hecho, presiona el botón de abajo para continuar.",
        userOptions: ["Ya llamé, ¿cuál es el siguiente paso?"]
    },
    {
        assistantMessage: "Excelente. Mientras esperas la ayuda, vamos a poner a la persona en una posición segura. \n\n**Acción 2: Pon a la persona de costado.** Esto se llama 'posición de recuperación' y evita que se ahogue si vomita. \n\n¿Necesitas que te muestre una imagen de cómo hacerlo?",
        userOptions: ["Sí, muéstrame una imagen.", "No, ya sé cómo hacerlo."]
    },
    {
      assistantMessage: "¡Genial! Así es como se guía en una emergencia: instrucciones cortas y botones para avanzar. Has completado el tutorial. \n\nAhora estás listo para usar el asistente en una situación real. Recuerda, siempre mantén la calma y sigue mis pasos.",
      userOptions: [],
      isLastStep: true,
    }
];
  
  
