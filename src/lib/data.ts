import React from 'react';
import { HeartPulse, Wind, ShieldAlert, UserRound } from 'lucide-react';

export const learningContent = [
  {
    title: 'RCP (Reanimación Cardiopulmonar)',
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
    title: 'Atragantamiento (Compresiones Abdominales)',
    icon: React.createElement(Wind),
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
    title: 'Respuesta a Convulsiones',
    icon: React.createElement(ShieldAlert),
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
    title: 'Desmayo (Síncope)',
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
