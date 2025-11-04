import React from 'react';
import {
  HeartPulse,
  Zap,
  ShieldAlert,
  UserRound,
  Wind,
  Brain,
  Bone,
  Flame,
} from 'lucide-react';
import type { Game, Scenario, QuizTopic } from './types';

export const learningContent = [
  {
    title: 'RCP (Reanimación Cardiopulmonar)',
    icon: React.createElement(HeartPulse),
    shortDescription: 'Compresiones torácicas para adultos.',
    description:
      'La Reanimación Cardiopulmonar (RCP) es un procedimiento de emergencia que se aplica cuando una persona ha dejado de respirar o su corazón ha dejado de latir. Esta guía se centra en la RCP con solo manos para adultos, siguiendo las recomendaciones internacionales.',
    steps: [
      {
        text: '1. Verifique la seguridad de la escena. Asegúrese de que ni usted ni la víctima estén en peligro antes de acercarse.',
      },
      {
        text: '2. Evalúe la capacidad de respuesta. Toque firmemente el hombro de la persona y pregunte en voz alta: "¿Estás bien?".',
      },
      {
        text: '3. Si no responde, pida ayuda inmediatamente. Grite para llamar la atención. Si está solo, llame al 107 (o al número de emergencia local) antes de hacer nada más. Si hay alguien cerca, pídale que llame y que busque un Desfibrilador Externo Automático (DEA).',
      },
      {
        text: '4. Verifique la respiración. Observe si el pecho sube y baja durante no más de 10 segundos. Si la persona no respira o solo jadea/boquea, necesita RCP.',
      },
      {
        text: '5. Inicie las compresiones torácicas. Arrodíllese al costado de la persona. Coloque la base de una mano en el centro del pecho, sobre la mitad inferior del esternón. Ponga la otra mano encima y entrelace los dedos.',
        image: 'https://picsum.photos/seed/cpr1/800/600',
      },
      {
        text: '6. Comprima fuerte y rápido. Con los brazos rectos y los hombros directamente sobre las manos, presione el pecho hacia abajo al menos 5 cm (pero no más de 6 cm). El ritmo debe ser de 100 a 120 compresiones por minuto (al ritmo de la canción "Stayin\' Alive").',
        image: 'https://picsum.photos/seed/cpr2/800/600',
      },
      {
        text: '7. Deje que el pecho se eleve por completo entre compresiones. No se apoye sobre el pecho.',
      },
      {
        text: '8. No se detenga. Continúe las compresiones sin interrupción hasta que llegue la ayuda médica, la persona muestre signos claros de vida (como respirar normalmente) o un DEA esté listo para usar.',
      },
    ],
    note: 'Esta guía es para RCP solo con las manos en adultos. Los procedimientos para niños y lactantes varían. La capacitación formal en un curso certificado es altamente recomendada para dominar la técnica.',
  },
  {
    title: 'Atragantamiento (Asfixia)',
    icon: React.createElement(ShieldAlert),
    shortDescription: 'Despejando una vía aérea bloqueada en adultos.',
    description:
      'El atragantamiento ocurre cuando un objeto extraño bloquea la garganta o la tráquea, impidiendo que el aire llegue a los pulmones. La acción rápida es crucial.',
    steps: [
      { text: '1. Evalúe la situación. Si la persona puede toser con fuerza, anímela a seguir tosiendo. No intervenga aún.' },
      {
        text: '2. Si la persona no puede respirar, toser o emitir sonidos, o si hace el signo universal de asfixia (manos a la garganta), actúe de inmediato.',
      },
      {
        text: '3. Pida a alguien que llame a emergencias (107).',
      },
      {
        text: '4. Dé 5 golpes en la espalda. Inclínese a la persona hacia adelante y dé 5 golpes firmes entre los omóplatos con la base de su mano.',
        image: 'https://picsum.photos/seed/choking1/800/600',
      },
      {
        text: '5. Realice 5 compresiones abdominales (Maniobra de Heimlich). Párese detrás de la persona. Haga un puño y colóquelo justo por encima del ombligo. Agarre el puño con la otra mano y presione bruscamente hacia adentro y hacia arriba.',
        image: 'https://picsum.photos/seed/choking2/800/600',
      },
      {
        text: '6. Alterne 5 golpes en la espalda y 5 compresiones abdominales hasta que el objeto sea expulsado o la persona quede inconsciente.',
      },
      {
        text: '7. Si la persona queda inconsciente, acuéstela con cuidado en el suelo e inicie la RCP inmediatamente.',
      },
    ],
    note: 'No realice compresiones abdominales en mujeres embarazadas o personas muy obesas. En su lugar, realice compresiones en el pecho, en el centro del esternón.',
  },
  {
    title: 'Convulsiones',
    icon: React.createElement(Zap),
    shortDescription: 'Mantener a alguien seguro durante una convulsión.',
    description:
      'Una convulsión es una alteración eléctrica repentina y no controlada en el cerebro. El objetivo principal es mantener a la persona segura hasta que la convulsión termine y prestarle ayuda después.',
    steps: [
      { text: '1. Mantenga la calma y acompañe a la persona. No la deje sola.' },
      {
        text: '2. Proteja de lesiones. Guíe suavemente a la persona al suelo. Retire del área cualquier objeto duro o afilado (gafas, muebles).',
      },
      {
        text: '3. Cuide su cabeza. Coloque algo suave y plano, como una chaqueta doblada, debajo de su cabeza.',
        image: 'https://picsum.photos/seed/seizure2/800/600',
      },
      {
        text: '4. Colóquela de costado. Gírela suavemente hacia un lado (posición de recuperación). Esto ayuda a que respire mejor y evita que se ahogue con la saliva.',
        image: 'https://picsum.photos/seed/seizure1/800/600',
      },
      {
        text: '5. No la sujete ni ponga nada en su boca. Contrario a la creencia popular, no se puede tragar la lengua. Poner objetos en la boca puede causar lesiones.',
      },
      {
        text: '6. Mida el tiempo de la convulsión. Es información útil para los servicios de emergencia.',
      },
      {
        text: '7. Llame a emergencias (107) si: la convulsión dura más de 5 minutos, la persona tiene dificultad para respirar o se pone azul, ocurre en el agua, está herida, está embarazada, tiene una condición médica como diabetes, o es su primera convulsión.',
      },
      {
        text: '8. Después de la convulsión, hable con la persona de manera calmada y tranquilizadora mientras recupera la conciencia. Puede estar confundida.',
      },
    ],
    note: 'La persona puede sentirse confundida o somnolienta después de la convulsión. Quédese con ella hasta que esté completamente alerta y segura.',
  },
  {
    title: 'Desmayo',
    icon: React.createElement(UserRound),
    shortDescription: 'Respondiendo a una breve pérdida de conciencia.',
    description:
      'El desmayo (síncope) es una pérdida temporal de la conciencia causada por una disminución del flujo sanguíneo al cerebro. Generalmente es breve y la persona se recupera por sí sola.',
    steps: [
      {
        text: '1. Si una persona se siente mareada, pálida o a punto de desmayarse, ayúdela a acostarse en el suelo inmediatamente. Si no es posible, que se siente con la cabeza entre las rodillas.',
      },
      {
        text: '2. Si la persona ya se ha desmayado, colóquela boca arriba con cuidado. Verifique que esté respirando.',
        image: 'https://picsum.photos/seed/fainting1/800/600',
      },
      {
        text: '3. Si respira, eleve sus piernas por encima del nivel del corazón (unos 30 cm) para mejorar el flujo sanguíneo al cerebro. No lo haga si sospecha una lesión.',
        image: 'https://picsum.photos/seed/fainting2/800/600',
      },
      { text: '4. Afloje cualquier ropa apretada (cinturones, corbatas, cuellos). Asegúrese de que haya aire fresco.' },
      {
        text: '5. La persona debería recuperar la conciencia en menos de un minuto. Si no lo hace, llame a emergencias (107) y prepárese para iniciar RCP si deja de respirar.',
      },
      {
        text: '6. Una vez que recupere la conciencia, no la deje levantar de inmediato. Debe permanecer acostada o sentada durante al menos 10-15 minutos para evitar otro desmayo.',
      },
      {
        text: '7. No le dé nada de comer o beber hasta que se haya recuperado por completo.',
      },
    ],
    note: 'Aunque a menudo no es grave, un desmayo puede indicar un problema médico subyacente. Se debe recomendar a la persona que consulte a un médico, especialmente si es la primera vez que ocurre, si sucede repetidamente o si se acompaña de otros síntomas.',
  },
];

export const scenarios: Scenario[] = [
    {
      id: 'fainting',
      title: 'Desmayo',
      description: 'Simulación de cómo actuar cuando alguien se desmaya.',
      icon: React.createElement(UserRound),
      steps: [
        {
          image: 'https://picsum.photos/seed/fainting1/800/600',
          question: 'Ves a alguien desplomarse. Caes al suelo pero parece que respira. ¿Qué haces primero?',
          options: [
            { text: 'Elevar sus piernas.', isCorrect: true, feedback: '¡Correcto! Elevar las piernas ayuda a que la sangre fluya de vuelta al cerebro.' },
            { text: 'Darle agua.', isCorrect: false, feedback: 'Incorrecto. Nunca le des líquidos a alguien que está inconsciente o semi-consciente.' },
            { text: 'Sacudirlo para que despierte.', isCorrect: false, feedback: 'Incorrecto. No lo sacudas, podrías causar una lesión si ha sufrido una caída.' },
          ],
        },
        {
          image: 'https://picsum.photos/seed/fainting2/800/600',
          question: 'La persona recupera la consciencia después de un minuto. ¿Qué haces ahora?',
          options: [
            { text: 'Ayudarla a levantarse de inmediato.', isCorrect: false, feedback: 'Incorrecto. Levantarla muy rápido podría hacer que se desmaye de nuevo.' },
            { text: 'Dejar que se siente y descanse por 10-15 minutos.', isCorrect: true, feedback: '¡Exacto! Debe descansar para recuperarse completamente antes de moverse.' },
            { text: 'Irte, ya está bien.', isCorrect: false, feedback: 'Incorrecto. Debes quedarte con la persona hasta que esté completamente alerta y segura.' },
          ],
        },
      ],
    },
    {
        id: 'choking',
        title: 'Atragantamiento',
        description: 'Aprende los pasos correctos para ayudar a alguien que se atraganta.',
        icon: React.createElement(ShieldAlert),
        steps: [
          {
            image: 'https://picsum.photos/seed/choking1/800/600',
            question: 'Una persona en tu mesa se agarra la garganta, no puede toser ni hablar. ¿Qué haces?',
            options: [
              { text: 'Le das agua para que beba.', isCorrect: false, feedback: 'Incorrecto. Darle líquidos puede empeorar la obstrucción.' },
              { text: 'Le das 5 golpes fuertes en la espalda.', isCorrect: true, feedback: '¡Correcto! Es el primer paso para intentar desalojar el objeto.' },
              { text: 'Llamas a emergencias y esperas.', isCorrect: false, feedback: 'Incorrecto. Debes actuar de inmediato mientras alguien más llama a emergencias.' },
            ],
          },
          {
            image: 'https://picsum.photos/seed/choking2/800/600',
            question: 'Los golpes en la espalda no funcionan. La persona sigue sin poder respirar. ¿Cuál es el siguiente paso?',
            options: [
              { text: 'Intentar sacar el objeto con tus dedos.', isCorrect: false, feedback: 'Incorrecto. Podrías empujar el objeto más adentro. Solo hazlo si puedes ver el objeto claramente.' },
              { text: 'Realizar 5 compresiones abdominales (Maniobra de Heimlich).', isCorrect: true, feedback: '¡Muy bien! Debes alternar 5 golpes en la espalda con 5 compresiones abdominales.' },
              { text: 'Iniciar RCP.', isCorrect: false, feedback: 'Incorrecto. La RCP solo se inicia si la persona queda inconsciente.' },
            ],
          },
        ],
      },
      {
        id: 'seizure',
        title: 'Convulsiones',
        description: 'Practica cómo mantener a salvo a alguien durante una convulsión.',
        icon: React.createElement(Zap),
        steps: [
            {
                image: 'https://picsum.photos/seed/seizure1/800/600',
                question: 'Alguien cae al suelo y comienza a tener espasmos violentos. ¿Qué es lo más importante que debes hacer?',
                options: [
                    { text: 'Sujetar a la persona para detener los movimientos.', isCorrect: false, feedback: 'Incorrecto. Nunca sujetes a alguien durante una convulsión, podrías lastimarla.' },
                    { text: 'Poner algo en su boca para que no se muerda la lengua.', isCorrect: false, feedback: '¡Peligroso y incorrecto! Esto puede causar lesiones graves en la boca o los dientes.' },
                    { text: 'Apartar los objetos cercanos y poner algo suave bajo su cabeza.', isCorrect: true, feedback: '¡Excelente! Tu prioridad es proteger a la persona de lesiones.' },
                ],
            },
            {
                image: 'https://picsum.photos/seed/seizure2/800/600',
                question: 'La convulsión dura 4 minutos y luego se detiene. La persona está confundida. ¿Qué haces ahora?',
                options: [
                    { text: 'Girar a la persona suavemente hacia un lado.', isCorrect: true, feedback: '¡Correcto! Esto ayuda a mantener sus vías respiratorias despejadas mientras se recupera.' },
                    { text: 'Darle algo de beber.', isCorrect: false, feedback: 'Incorrecto. No le des nada de comer o beber hasta que esté completamente despierta y alerta.' },
                    { text: 'Dejarla sola para que descanse.', isCorrect: false, feedback: 'Incorrecto. Debes quedarte con la persona hasta que esté completamente recuperada o hasta que llegue ayuda médica.' },
                ],
            },
        ],
      },
      {
        id: 'cpr',
        title: 'RCP',
        description: 'Aprende a realizar la reanimación cardiopulmonar.',
        icon: React.createElement(HeartPulse),
        steps: [
            {
                image: 'https://picsum.photos/seed/cpr1/800/600',
                question: 'Encuentras a una persona inconsciente que no respira. Ya has llamado a emergencias. ¿Dónde colocas tus manos para iniciar las compresiones?',
                options: [
                    { text: 'En la parte superior del abdomen.', isCorrect: false, feedback: 'Incorrecto. Las compresiones deben hacerse sobre el pecho para ser efectivas.' },
                    { text: 'En el centro del pecho, sobre el esternón.', isCorrect: true, feedback: '¡Perfecto! Esa es la ubicación correcta para bombear el corazón eficazmente.' },
                    { text: 'Sobre el lado izquierdo del pecho, donde está el corazón.', isCorrect: false, feedback: 'Incorrecto. Las manos deben estar en el centro del pecho para una compresión adecuada.' },
                ],
            },
            {
                image: 'https://picsum.photos/seed/cpr2/800/600',
                question: 'Estás haciendo compresiones. ¿A qué ritmo y profundidad debes hacerlo?',
                options: [
                    { text: 'Tan rápido y fuerte como puedas.', isCorrect: false, feedback: 'Incorrecto. Hay un ritmo y profundidad específicos para maximizar la eficacia y minimizar el daño.' },
                    { text: 'A un ritmo de 100-120 por minuto, y al menos 5 cm de profundidad.', isCorrect: true, feedback: '¡Correcto! Este es el ritmo y la profundidad recomendados por las guías internacionales.' },
                    { text: 'A un ritmo de 60 por minuto, y unos 2 cm de profundidad.', isCorrect: false, feedback: 'Incorrecto. Eso es demasiado lento y superficial para ser efectivo.' },
                ],
            },
        ],
    },
];

export const quizTopics: QuizTopic[] = [
    { id: 'RCP', title: 'RCP', description: 'Pon a prueba tus conocimientos sobre Reanimación Cardiopulmonar.', icon: React.createElement(HeartPulse) },
    { id: 'Atragantamiento', title: 'Atragantamiento', description: 'Aprende cómo actuar cuando alguien se está ahogando.', icon: React.createElement(ShieldAlert) },
    { id: 'Convulsiones', title: 'Convulsiones', description: 'Evalúa tu conocimiento sobre cómo asistir en una convulsión.', icon: React.createElement(Zap) },
    { id: 'Desmayo', title: 'Desmayo', description: 'Reconoce y responde a una persona que se desmaya.', icon: React.createElement(UserRound) },
];
