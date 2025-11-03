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
      'La RCP puede ayudar a salvar una vida durante un paro cardíaco, cuando el corazón deja de latir. Implica compresiones torácicas para mantener la circulación sanguínea.',
    steps: [
      'Verifique la seguridad y la capacidad de respuesta. Toque a la persona y grite: "¿Estás bien?"',
      'Llame al 911 o pida a alguien que llame.',
      'Coloque el talón de una mano en el centro del pecho. Coloque la otra mano encima.',
      'Empuje con fuerza y rapidez, a un ritmo de 100 a 120 compresiones por minuto. Deje que el pecho se eleve por completo entre compresiones.',
      'Continúe hasta que llegue la ayuda médica o la persona comience a respirar.',
    ],
    note: 'Esta guía es para RCP solo con las manos en adultos. Los procedimientos para niños y bebés son diferentes.',
  },
  {
    title: 'Asfixia / Atragantamiento',
    icon: React.createElement(ShieldAlert),
    shortDescription: 'Despejando una vía aérea bloqueada.',
    description:
      'Las compresiones abdominales (la maniobra de Heimlich) pueden desalojar un objeto de la vía aérea de una persona que se está atragantando.',
    steps: [
      'Pregunte: "¿Te estás atragantando?" Si la persona no puede hablar, toser o respirar, necesita ayuda.',
      'Párese detrás de la persona. Rodee su cintura con sus brazos.',
      'Haga un puño con una mano. Colóquelo ligeramente por encima del ombligo de la persona.',
      'Agarre el puño con la otra mano. Presione con fuerza en el abdomen con una compresión rápida hacia arriba.',
      'Repita las compresiones hasta que el objeto sea expulsado o la persona quede inconsciente.',
    ],
    note: 'Si la persona queda inconsciente, comience la RCP.',
  },
  {
    title: 'Convulsiones',
    icon: React.createElement(Zap),
    shortDescription: 'Mantener a alguien seguro durante una convulsión.',
    description:
      'Saber cómo responder a una convulsión puede prevenir lesiones y garantizar que la persona reciba la atención que necesita.',
    steps: [
      'Acomode a la persona en el suelo y despeje el área de objetos duros o afilados.',
      'Gire suavemente a la persona hacia un lado para ayudarla a respirar.',
      'Coloque algo suave debajo de su cabeza.',
      'Cronometre la convulsión. Llame al 911 si dura más de 5 minutos o si la persona tiene dificultad para respirar después.',
      'No sujete a la persona ni le ponga nada en la boca.',
      'Quédese con la persona hasta que termine la convulsión y esté completamente despierta.',
    ],
    note: 'Después de la convulsión, sea tranquilizador y calmado, ya que la persona puede estar confundida.',
  },
  {
    title: 'Desmayo',
    icon: React.createElement(UserRound),
    shortDescription: 'Respondiendo a una breve pérdida de conciencia.',
    description:
      'El desmayo es una pérdida temporal de la conciencia. Ocurre cuando no hay suficiente flujo sanguíneo al cerebro.',
    steps: [
      'Si se siente mareado, acuéstese o siéntese con la cabeza entre las rodillas.',
      'Si alguien más se desmaya, colóquelo boca arriba.',
      'Verifique la respiración. Si respira, eleve sus piernas por encima del nivel del corazón (unas 12 pulgadas) para restaurar el flujo sanguíneo al cerebro.',
      'Afloje cualquier ropa ajustada.',
      'La persona debería recuperar la conciencia en un minuto aproximadamente. Si no lo hace, llame al 911.',
      'Ayude a la persona a sentarse lentamente después de que se recupere.',
    ],
    note: 'Un desmayo a veces puede ser un signo de una afección médica grave. Aconseje a la persona que consulte a un médico.',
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
