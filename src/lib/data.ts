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
    title: 'Instrucciones de RCP',
    icon: React.createElement(HeartPulse),
    shortDescription: 'Compresiones torácicas solo con las manos.',
    description:
      'La Reanimación Cardiopulmonar (RCP) es crucial durante un paro cardíaco. Estas instrucciones se basan en las guías de la American Heart Association (AHA) para RCP realizada por un rescatador no profesional en adultos.',
    steps: [
      {
        text: 'Verifique la seguridad del lugar. Luego, verifique si la persona responde. Tóquela en el hombro y pregunte en voz alta: "¿Se encuentra bien?".',
      },
      {
        text: 'Si no responde y no respira o solo jadea, llame inmediatamente a los servicios de emergencia (107) o pida a otra persona que lo haga. Si hay un Desfibrilador Externo Automático (DEA) disponible, pida que lo traigan.',
      },
      {
        text: 'Coloque a la persona boca arriba sobre una superficie firme y plana.',
      },
      {
        text: 'Arrodíllese al costado de la persona. Coloque la base de una mano en el centro del pecho, sobre el esternón. Coloque la otra mano encima de la primera.',
        image: '/cpr_step1.png',
      },
      {
        text: 'Mantenga los brazos rectos y los hombros directamente sobre sus manos. Empuje con fuerza y rapidez, comprimiendo el pecho al menos 5 cm (2 pulgadas) de profundidad, a un ritmo de 100 a 120 compresiones por minuto.',
        image: '/cpr_step2.png',
      },
      {
        text: 'Deje que el pecho se eleve por completo entre cada compresión.',
      },
      {
        text: 'Continúe las compresiones sin interrupción hasta que llegue la ayuda médica, la persona comience a moverse o un DEA esté listo para usar.',
      },
    ],
    note: 'Esta guía es para RCP solo con las manos en adultos. Los procedimientos para niños y lactantes varían. La capacitación formal es altamente recomendada.',
  },
  {
    title: 'Asfixia / Atragantamiento',
    icon: React.createElement(ShieldAlert),
    shortDescription: 'Despejando una vía aérea bloqueada.',
    description:
      'Las compresiones abdominales (maniobra de Heimlich) pueden desalojar un objeto de la vía aérea de una persona consciente que se está atragantando. Estas pautas siguen las recomendaciones de la Cruz Roja.',
    steps: [
      { text: 'Si la persona puede toser con fuerza, anímela a seguir tosiendo.' },
      {
        text: 'Si la persona no puede respirar, toser o hablar, pida a alguien que llame a emergencias (107).',
      },
      {
        text: 'Párese detrás de la persona. Dé 5 golpes en la espalda entre los omóplatos con la base de la mano.',
        image: '/choking_step1.png',
      },
      {
        text: 'Si eso no funciona, realice 5 compresiones abdominales (maniobra de Heimlich): rodee la cintura con sus brazos, haga un puño y colóquelo justo por encima del ombligo. Agarre el puño con la otra mano y presione bruscamente hacia adentro y hacia arriba.',
        image: '/choking_step2.png',
      },
      {
        text: 'Alterne entre 5 golpes en la espalda y 5 compresiones abdominales hasta que el objeto sea expulsado o la persona quede inconsciente.',
      },
      {
        text: 'Si la persona queda inconsciente, comience la RCP inmediatamente.',
      },
    ],
    note: 'No realice compresiones abdominales en mujeres embarazadas o personas muy obesas. En su lugar, realice compresiones en el pecho.',
  },
  {
    title: 'Convulsiones',
    icon: React.createElement(Zap),
    shortDescription: 'Mantener a alguien seguro durante una convulsión.',
    description:
      'Saber cómo responder a una convulsión puede prevenir lesiones. El objetivo principal es mantener a la persona segura hasta que la convulsión termine.',
    steps: [
      { text: 'Mantenga la calma y acompañe a la persona.' },
      {
        text: 'Retire del área cualquier objeto duro o afilado para prevenir lesiones.',
      },
      {
        text: 'Coloque a la persona en el suelo en un área segura. Gírela suavemente hacia un lado para ayudar a mantener la vía aérea despejada.',
        image: '/seizure_step1.png',
      },
      {
        text: 'Coloque algo suave y plano, como una chaqueta doblada, debajo de su cabeza.',
        image: '/seizure_step2.png',
      },
      {
        text: 'Tome el tiempo de la convulsión. Llame a emergencias (107) si dura más de 5 minutos, si ocurre otra convulsión inmediatamente, si la persona tiene dificultad para respirar, está herida, o si es la primera vez que tiene una convulsión.',
      },
      { text: 'Nunca intente sujetar a la persona ni ponga nada en su boca.' },
      {
        text: 'Después de la convulsión, hable con la persona de manera calmada y tranquilizadora mientras recupera la conciencia.',
      },
    ],
    note: 'La persona puede sentirse confundida o somnolienta después de la convulsión. Quédese con ella hasta que esté completamente alerta.',
  },
  {
    title: 'Desmayo',
    icon: React.createElement(UserRound),
    shortDescription: 'Respondiendo a una breve pérdida de conciencia.',
    description:
      'El desmayo es una pérdida temporal de la conciencia causada por una disminución del flujo sanguíneo al cerebro. Generalmente es breve.',
    steps: [
      {
        text: 'Si una persona se siente mareada o a punto de desmayarse, ayúdela a acostarse o a sentarse con la cabeza entre las rodillas.',
      },
      {
        text: 'Si la persona ya se ha desmayado, colóquela boca arriba.',
        image: '/fainting_step1.png',
      },
      {
        text: 'Verifique que esté respirando. Si no respira, llame a emergencias (107) y comience la RCP.',
      },
      {
        text: 'Si está respirando, eleve sus piernas por encima del nivel del corazón (unos 30 cm) para mejorar el flujo sanguíneo al cerebro, a menos que sospeche una lesión en la cabeza, cuello o espalda.',
        image: '/fainting_step2.png',
      },
      { text: 'Afloje cualquier ropa apretada (cinturones, collares).' },
      {
        text: 'La persona debería recuperar la conciencia en aproximadamente un minuto. Si no lo hace, llame a emergencias (107).',
      },
      {
        text: 'Una vez que recupere la conciencia, no la deje levantar de inmediato. Debe permanecer acostada o sentada durante al menos 10-15 minutos.',
      },
    ],
    note: 'Aunque a menudo no es grave, un desmayo puede indicar un problema médico subyacente. Se debe recomendar a la persona que consulte a un médico.',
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
          image: '/fainting_step1.png',
          question: 'Ves a alguien desplomarse. Caes al suelo pero parece que respira. ¿Qué haces primero?',
          options: [
            { text: 'Elevar sus piernas.', isCorrect: true, feedback: '¡Correcto! Elevar las piernas ayuda a que la sangre fluya de vuelta al cerebro.' },
            { text: 'Darle agua.', isCorrect: false, feedback: 'Incorrecto. Nunca le des líquidos a alguien que está inconsciente o semi-consciente.' },
            { text: 'Sacudirlo para que despierte.', isCorrect: false, feedback: 'Incorrecto. No lo sacudas, podrías causar una lesión si ha sufrido una caída.' },
          ],
        },
        {
          image: '/fainting_step2.png',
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
            image: '/choking_step1.png',
            question: 'Una persona en tu mesa se agarra la garganta, no puede toser ni hablar. ¿Qué haces?',
            options: [
              { text: 'Le das agua para que beba.', isCorrect: false, feedback: 'Incorrecto. Darle líquidos puede empeorar la obstrucción.' },
              { text: 'Le das 5 golpes fuertes en la espalda.', isCorrect: true, feedback: '¡Correcto! Es el primer paso para intentar desalojar el objeto.' },
              { text: 'Llamas a emergencias y esperas.', isCorrect: false, feedback: 'Incorrecto. Debes actuar de inmediato mientras alguien más llama a emergencias.' },
            ],
          },
          {
            image: '/choking_step2.png',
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
                image: '/seizure_step1.png',
                question: 'Alguien cae al suelo y comienza a tener espasmos violentos. ¿Qué es lo más importante que debes hacer?',
                options: [
                    { text: 'Sujetar a la persona para detener los movimientos.', isCorrect: false, feedback: 'Incorrecto. Nunca sujetes a alguien durante una convulsión, podrías lastimarla.' },
                    { text: 'Poner algo en su boca para que no se muerda la lengua.', isCorrect: false, feedback: '¡Peligroso y incorrecto! Esto puede causar lesiones graves en la boca o los dientes.' },
                    { text: 'Apartar los objetos cercanos y poner algo suave bajo su cabeza.', isCorrect: true, feedback: '¡Excelente! Tu prioridad es proteger a la persona de lesiones.' },
                ],
            },
            {
                image: '/seizure_step2.png',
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
                image: '/cpr_step1.png',
                question: 'Encuentras a una persona inconsciente que no respira. Ya has llamado a emergencias. ¿Dónde colocas tus manos para iniciar las compresiones?',
                options: [
                    { text: 'En la parte superior del abdomen.', isCorrect: false, feedback: 'Incorrecto. Las compresiones deben hacerse sobre el pecho para ser efectivas.' },
                    { text: 'En el centro del pecho, sobre el esternón.', isCorrect: true, feedback: '¡Perfecto! Esa es la ubicación correcta para bombear el corazón eficazmente.' },
                    { text: 'Sobre el lado izquierdo del pecho, donde está el corazón.', isCorrect: false, feedback: 'Incorrecto. Las manos deben estar en el centro del pecho para una compresión adecuada.' },
                ],
            },
            {
                image: '/cpr_step2.png',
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
    { id: 'cpr', title: 'RCP', description: 'Pon a prueba tus conocimientos sobre Reanimación Cardiopulmonar.', icon: React.createElement(HeartPulse) },
    { id: 'burns', title: 'Quemaduras', description: '¿Sabes cómo tratar diferentes tipos de quemaduras?', icon: React.createElement(Flame) },
    { id: 'fractures', title: 'Fracturas', description: 'Evalúa tu conocimiento sobre inmovilización y cuidado de fracturas.', icon: React.createElement(Bone) },
    { id: 'stroke', title: 'ACV', description: 'Reconoce los signos de un Accidente Cerebrovascular.', icon: React.createElement(Brain) },
    { id: 'asthma', title: 'Ataque de Asma', description: 'Aprende a asistir durante un ataque de asma.', icon: React.createElement(Wind) },
];
