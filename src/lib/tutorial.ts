export interface TutorialStep {
    assistantMessage: string;
    userOptions: string[];
    isLastStep?: boolean;
}
  
export const tutorialSteps: TutorialStep[] = [
    {
      assistantMessage: "¡Hola! Bienvenido al tutorial interactivo. Estoy aquí para enseñarte cómo puedo ayudarte en una emergencia. \n\nPara empezar, imagina que alguien cerca tuyo se desmaya de repente. ¿Qué información me darías?",
      userOptions: [
        "Mi amigo se desmayó.",
        "Ayuda, alguien no responde.",
        "Necesito ayuda con una emergencia."
      ]
    },
    {
      assistantMessage: "Entendido. Gracias por la información. Para ayudarte mejor, necesito que sigas estos pasos: \n\n1. Asegúrate de que el área sea segura para ti y para la persona. \n2. Toca su hombro y pregúntale en voz alta si está bien. \n3. Revisa si está respirando normalmente. \n\nUna vez que hayas hecho eso, selecciona una de las siguientes opciones.",
      userOptions: [
        "No responde, pero respira normalmente.",
        "No responde y no respira."
      ]
    },
    {
      assistantMessage: "Perfecto. Como respira, no es necesario hacer RCP. \nAhora, sigue estas instrucciones: \n\n1. Llama a emergencias (107) para que envíen ayuda profesional. \n2. Coloca a la persona boca arriba y levanta sus piernas unos 30 cm. Esto ayuda a que la sangre vuelva al cerebro. \n3. Afloja cualquier ropa ajustada que pueda tener. \n\n¿Ves lo fácil que es? Me das la información y yo te doy los pasos a seguir.",
      userOptions: [
        "Entendido, ¡es muy claro!"
      ],
      isLastStep: true,
    }
];
  
  