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
    images: ['/cpr_step1.png', '/cpr_step2.png'],
    steps: [
      'Verifique la seguridad del lugar. Luego, verifique si la persona responde. Tóquela en el hombro y pregunte en voz alta: "¿Se encuentra bien?".',
      'Si no responde y no respira o solo jadea, llame inmediatamente a los servicios de emergencia (107) o pida a otra persona que lo haga. Si hay un Desfibrilador Externo Automático (DEA) disponible, pida que lo traigan.',
      'Coloque a la persona boca arriba sobre una superficie firme y plana.',
      'Arrodíllese al costado de la persona. Coloque la base de una mano en el centro del pecho, sobre el esternón. Coloque la otra mano encima de la primera.',
      'Mantenga los brazos rectos y los hombros directamente sobre sus manos. Empuje con fuerza y rapidez, comprimiendo el pecho al menos 5 cm (2 pulgadas) de profundidad, a un ritmo de 100 a 120 compresiones por minuto.',
      'Deje que el pecho se eleve por completo entre cada compresión.',
      'Continúe las compresiones sin interrupción hasta que llegue la ayuda médica, la persona comience a moverse o un DEA esté listo para usar.',
    ],
    note: 'Esta guía es para RCP solo con las manos en adultos. Los procedimientos para niños y lactantes varían. La capacitación formal es altamente recomendada.',
  },
  {
    title: 'Asfixia / Atragantamiento',
    icon: React.createElement(ShieldAlert),
    shortDescription: 'Despejando una vía aérea bloqueada.',
    description:
      'Las compresiones abdominales (maniobra de Heimlich) pueden desalojar un objeto de la vía aérea de una persona consciente que se está atragantando. Estas pautas siguen las recomendaciones de la Cruz Roja.',
    images: ['/choking_step1.png', '/choking_step2.png'],
    steps: [
      'Si la persona puede toser con fuerza, anímela a seguir tosiendo.',
      'Si la persona no puede respirar, toser o hablar, pida a alguien que llame a emergencias (107).',
      'Párese detrás de la persona. Dé 5 golpes en la espalda entre los omóplatos con la base de la mano.',
      'Si eso no funciona, realice 5 compresiones abdominales (maniobra de Heimlich): rodee la cintura con sus brazos, haga un puño y colóquelo justo por encima del ombligo. Agarre el puño con la otra mano y presione bruscamente hacia adentro y hacia arriba.',
      'Alterne entre 5 golpes en la espalda y 5 compresiones abdominales hasta que el objeto sea expulsado o la persona quede inconsciente.',
      'Si la persona queda inconsciente, comience la RCP inmediatamente.',
    ],
    note: 'No realice compresiones abdominales en mujeres embarazadas o personas muy obesas. En su lugar, realice compresiones en el pecho.',
  },
  {
    title: 'Convulsiones',
    icon: React.createElement(Zap),
    shortDescription: 'Mantener a alguien seguro durante una convulsión.',
    description:
      'Saber cómo responder a una convulsión puede prevenir lesiones. El objetivo principal es mantener a la persona segura hasta que la convulsión termine.',
    images: ['/seizure_step1.png', '/seizure_step2.png'],
    steps: [
      'Mantenga la calma y acompañe a la persona.',
      'Retire del área cualquier objeto duro o afilado para prevenir lesiones.',
      'Coloque a la persona en el suelo en un área segura. Gírela suavemente hacia un lado para ayudar a mantener la vía aérea despejada.',
      'Coloque algo suave y plano, como una chaqueta doblada, debajo de su cabeza.',
      'Tome el tiempo de la convulsión. Llame a emergencias (107) si dura más de 5 minutos, si ocurre otra convulsión inmediatamente, si la persona tiene dificultad para respirar, está herida, o si es la primera vez que tiene una convulsión.',
      'Nunca intente sujetar a la persona ni ponga nada en su boca.',
      'Después de la convulsión, hable con la persona de manera calmada y tranquilizadora mientras recupera la conciencia.',
    ],
    note: 'La persona puede sentirse confundida o somnolienta después de la convulsión. Quédese con ella hasta que esté completamente alerta.',
  },
  {
    title: 'Desmayo',
    icon: React.createElement(UserRound),
    shortDescription: 'Respondiendo a una breve pérdida de conciencia.',
    description:
      'El desmayo es una pérdida temporal de la conciencia causada por una disminución del flujo sanguíneo al cerebro. Generalmente es breve.',
    images: ['/fainting_step1.png', '/fainting_step2.png'],
    steps: [
      'Si una persona se siente mareada o a punto de desmayarse, ayúdela a acostarse o a sentarse con la cabeza entre las rodillas.',
      'Si la persona ya se ha desmayado, colóquela boca arriba.',
      'Verifique que esté respirando. Si no respira, llame a emergencias (107) y comience la RCP.',
      'Si está respirando, eleve sus piernas por encima del nivel del corazón (unos 30 cm) para mejorar el flujo sanguíneo al cerebro, a menos que sospeche una lesión en la cabeza, cuello o espalda.',
      'Afloje cualquier ropa apretada (cinturones, collares).',
      'La persona debería recuperar la conciencia en aproximadamente un minuto. Si no lo hace, llame a emergencias (107).',
      'Una vez que recupere la conciencia, no la deje levantar de inmediato. Debe permanecer acostada o sentada durante al menos 10-15 minutos.',
    ],
    note: 'Aunque a menudo no es grave, un desmayo puede indicar un problema médico subyacente. Se debe recomendar a la persona que consulte a un médico.',
  },
];

export const games: Game[] = [
  {
    id: 'roulette',
    level: 1,
    title: 'Ruleta de Consejos',
    description: 'Gira la ruleta y obtén un consejo rápido de primeros auxilios.',
  },
  {
    id: 'order-steps',
    level: 2,
    title: 'Ordenar los Pasos',
    description: 'Arrastra y suelta para ordenar los pasos de un procedimiento.',
  },
  {
    id: 'match-definitions',
    level: 3,
    title: 'Unir Definiciones',
    description: 'Une los términos de primeros auxilios con sus definiciones.',
  },
  {
    id: 'symptom-checker',
    level: 4,
    title: 'Semáforo de Síntomas',
    description: 'Clasifica los síntomas por su nivel de gravedad.',
  },
  {
    id: 'memory-game',
    level: 5,
    title: 'Juego de Memoria',
    description: 'Encuentra los pares de cartas relacionadas con emergencias.',
  },
];

export const scenarios: Omit<Scenario, 'steps'>[] = [
    { id: 'fainting', title: 'Desmayo', description: 'Simulación de cómo actuar cuando alguien se desmaya.', icon: React.createElement(UserRound) },
    { id: 'choking', title: 'Atragantamiento', description: 'Aprende los pasos correctos para ayudar a alguien que se atraganta.', icon: React.createElement(ShieldAlert) },
    { id: 'seizure', title: 'Convulsiones', description: 'Practica cómo mantener a salvo a alguien durante una convulsión.', icon: React.createElement(Zap) },
];

export const quizTopics: QuizTopic[] = [
    { id: 'cpr', title: 'RCP', description: 'Pon a prueba tus conocimientos sobre Reanimación Cardiopulmonar.', icon: React.createElement(HeartPulse) },
    { id: 'burns', title: 'Quemaduras', description: '¿Sabes cómo tratar diferentes tipos de quemaduras?', icon: React.createElement(Flame) },
    { id: 'fractures', title: 'Fracturas', description: 'Evalúa tu conocimiento sobre inmovilización y cuidado de fracturas.', icon: React.createElement(Bone) },
    { id: 'stroke', title: 'ACV', description: 'Reconoce los signos de un Accidente Cerebrovascular.', icon: React.createElement(Brain) },
    { id: 'asthma', title: 'Ataque de Asma', description: 'Aprende a asistir durante un ataque de asma.', icon: React.createElement(Wind) },
];
