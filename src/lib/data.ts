import React from 'react';
import {
  HeartPulse,
  Zap,
  ShieldAlert,
  UserRound,
} from 'lucide-react';
import type { Scenario, QuizTopic, LearningContent } from './types';

export const learningContent: LearningContent[] = [
  {
    id: 'RCP',
    title: {
      es: 'RCP (Reanimación Cardiopulmonar)',
      en: 'CPR (Cardiopulmonary Resuscitation)',
    },
    icon: React.createElement(HeartPulse),
    shortDescription: {
      es: 'Compresiones torácicas para adultos.',
      en: 'Chest compressions for adults.',
    },
    description: {
      es: 'La Reanimación Cardiopulmonar (RCP) es un procedimiento de emergencia que se aplica cuando una persona ha dejado de respirar o su corazón ha dejado de latir. Esta guía se centra en la RCP con solo manos para adultos, siguiendo las recomendaciones internacionales.',
      en: 'Cardiopulmonary Resuscitation (CPR) is an emergency procedure applied when a person has stopped breathing or their heart has stopped beating. This guide focuses on hands-only CPR for adults, following international recommendations.',
    },
    steps: [
      {
        text: {
          es: '1. Verifique la seguridad de la escena. Asegúrese de que ni usted ni la víctima estén en peligro antes de acercarse.',
          en: '1. Check the scene for safety. Ensure that neither you nor the victim are in danger before approaching.',
        },
      },
      {
        text: {
          es: '2. Evalúe la capacidad de respuesta. Toque firmemente el hombro de la persona y pregunte en voz alta: "¿Estás bien?".',
          en: '2. Check for responsiveness. Firmly tap the person\'s shoulder and ask loudly, "Are you okay?".',
        },
      },
      {
        text: {
          es: '3. Si no responde, pida ayuda inmediatamente. Grite para llamar la atención. Si está solo, llame al 107 (o al número de emergencia local) antes de hacer nada más. Si hay alguien cerca, pídale que llame y que busque un Desfibrilador Externo Automático (DEA).',
          en: '3. If there is no response, call for help immediately. Shout to get attention. If you are alone, call 107 (or your local emergency number) before doing anything else. If someone is nearby, ask them to call and find an Automated External Defibrillator (AED).',
        },
      },
      {
        text: {
          es: '4. Verifique la respiración. Observe si el pecho sube y baja durante no más de 10 segundos. Si la persona no respira o solo jadea/boquea, necesita RCP.',
          en: '4. Check for breathing. Watch to see if the chest rises and falls for no more than 10 seconds. If the person is not breathing or is only gasping, they need CPR.',
        },
      },
      {
        text: {
          es: '5. Inicie las compresiones torácicas. Arrodíllese al costado de la persona. Coloque la base de una mano en el centro del pecho, sobre la mitad inferior del esternón. Ponga la otra mano encima y entrelace los dedos.',
          en: '5. Begin chest compressions. Kneel beside the person. Place the heel of one hand on the center of the chest, over the lower half of the breastbone. Place your other hand on top and interlace your fingers.',
        },
        image: '/cpr_step1.png',
      },
      {
        text: {
          es: '6. Comprima fuerte y rápido. Con los brazos rectos y los hombros directamente sobre las manos, presione el pecho hacia abajo al menos 5 cm (pero no más de 6 cm). El ritmo debe ser de 100 a 120 compresiones por minuto (al ritmo de la canción "Stayin\' Alive").',
          en: '6. Push hard and fast. With straight arms and your shoulders directly over your hands, push down on the chest at least 5 cm (but no more than 6 cm). The rate should be 100 to 120 compressions per minute (to the beat of the song "Stayin\' Alive").',
        },
        image: '/cpr_step2.png',
      },
      {
        text: {
          es: '7. Deje que el pecho se eleve por completo entre compresiones. No se apoye sobre el pecho.',
          en: '7. Allow the chest to rise completely between compressions. Do not lean on the chest.',
        },
      },
      {
        text: {
          es: '8. No se detenga. Continúe las compresiones sin interrupción hasta que llegue la ayuda médica, la persona muestre signos claros de vida (como respirar normalmente) o un DEA esté listo para usar.',
          en: '8. Do not stop. Continue compressions without interruption until medical help arrives, the person shows clear signs of life (like breathing normally), or an AED is ready to use.',
        },
      },
    ],
    note: {
      es: 'Esta guía es para RCP solo con las manos en adultos. Los procedimientos para niños y lactantes varían. La capacitación formal en un curso certificado es altamente recomendada para dominar la técnica.',
      en: 'This guide is for hands-only CPR on adults. Procedures for children and infants vary. Formal training in a certified course is highly recommended to master the technique.',
    },
  },
  {
    id: 'Atragantamiento',
    title: { es: 'Atragantamiento (Asfixia)', en: 'Choking (Asphyxia)' },
    icon: React.createElement(ShieldAlert),
    shortDescription: {
      es: 'Despejando una vía aérea bloqueada en adultos.',
      en: 'Clearing a blocked airway in adults.',
    },
    description: {
      es: 'El atragantamiento ocurre cuando un objeto extraño bloquea la garganta o la tráquea, impidiendo que el aire llegue a los pulmones. La acción rápida es crucial.',
      en: 'Choking occurs when a foreign object blocks the throat or windpipe, preventing air from reaching the lungs. Quick action is crucial.',
    },
    steps: [
      {
        text: {
          es: '1. Evalúe la situación. Si la persona puede toser con fuerza, anímela a seguir tosiendo. No intervenga aún.',
          en: '1. Assess the situation. If the person can cough forcefully, encourage them to keep coughing. Do not intervene yet.',
        },
      },
      {
        text: {
          es: '2. Si la persona no puede respirar, toser o emitir sonidos, o si hace el signo universal de asfixia (manos a la garganta), actúe de inmediato.',
          en: '2. If the person cannot breathe, cough, or make sounds, or if they use the universal sign for choking (hands on the throat), act immediately.',
        },
      },
      {
        text: {
          es: '3. Pida a alguien que llame a emergencias (107).',
          en: '3. Have someone call for emergency services (e.g., 911).',
        },
      },
      {
        text: {
          es: '4. Dé 5 golpes en la espalda. Inclínese a la persona hacia adelante y dé 5 firmes golpes entre los omóplatos con la base de su mano.',
          en: '4. Give 5 back blows. Bend the person forward and give 5 firm blows between the shoulder blades with the heel of your hand.',
        },
        image: '/choking_step1.png',
      },
      {
        text: {
          es: '5. Realice 5 compresiones abdominales (Maniobra de Heimlich). Párese detrás de la persona. Haga un puño y colóquelo justo por encima del ombligo. Agarre el puño con la otra mano y presione bruscamente hacia adentro y hacia arriba.',
          en: '5. Perform 5 abdominal thrusts (Heimlich Maneuver). Stand behind the person. Make a fist and place it just above the navel. Grasp the fist with your other hand and press sharply inward and upward.',
        },
        image: '/choking_step2.png',
      },
      {
        text: {
          es: '6. Alterne 5 golpes en la espalda y 5 compresiones abdominales hasta que el objeto sea expulsado o la persona quede inconsciente.',
          en: '6. Alternate between 5 back blows and 5 abdominal thrusts until the object is expelled or the person becomes unconscious.',
        },
      },
      {
        text: {
          es: '7. Si la persona queda inconsciente, acuéstela con cuidado en el suelo e inicie la RCP inmediatamente.',
          en: '7. If the person becomes unconscious, carefully lay them on the floor and begin CPR immediately.',
        },
      },
    ],
    note: {
      es: 'No realice compresiones abdominales en mujeres embarazadas o personas muy obesas. En su lugar, realice compresiones en el pecho, en el centro del esternón.',
      en: 'Do not perform abdominal thrusts on pregnant women or very obese individuals. Instead, perform chest thrusts at the center of the breastbone.',
    },
  },
  {
    id: 'Convulsiones',
    title: { es: 'Convulsiones', en: 'Seizures' },
    icon: React.createElement(Zap),
    shortDescription: {
      es: 'Mantener a alguien seguro durante una convulsión.',
      en: 'Keeping someone safe during a seizure.',
    },
    description: {
      es: 'Una convulsión es una alteración eléctrica repentina y no controlada en el cerebro. El objetivo principal es mantener a la persona segura hasta que la convulsión termine y prestarle ayuda después.',
      en: 'A seizure is a sudden, uncontrolled electrical disturbance in the brain. The main goal is to keep the person safe until the seizure ends and to provide help afterward.',
    },
    steps: [
      {
        text: {
          es: '1. Mantenga la calma y acompañe a la persona. No la deje sola.',
          en: '1. Stay calm and stay with the person. Do not leave them alone.',
        },
      },
      {
        text: {
          es: '2. Proteja de lesiones. Guíe suavemente a la persona al suelo. Retire del área cualquier objeto duro o afilado (gafas, muebles).',
          en: '2. Protect from injury. Gently guide the person to the floor. Remove any hard or sharp objects from the area (glasses, furniture).',
        },
      },
      {
        text: {
          es: '3. Cuide su cabeza. Coloque algo suave y plano, como una chaqueta doblada, debajo de su cabeza.',
          en: '3. Protect their head. Place something soft and flat, like a folded jacket, under their head.',
        },
        image: '/seizure_step2.png',
      },
      {
        text: {
          es: '4. Colóquela de costado. Gírela suavemente hacia un lado (posición de recuperación). Esto ayuda a que respire mejor y evita que se ahogue con la saliva.',
          en: '4. Turn them onto their side. Gently roll them into the recovery position. This helps them breathe better and prevents choking on saliva.',
        },
        image: '/seizure_step1.png',
      },
      {
        text: {
          es: '5. No la sujete ni ponga nada en su boca. Contrario a la creencia popular, no se puede tragar la lengua. Poner objetos en la boca puede causar lesiones.',
          en: '5. Do not hold them down or put anything in their mouth. Contrary to popular belief, a person cannot swallow their tongue. Putting objects in their mouth can cause injuries.',
        },
      },
      {
        text: {
          es: '6. Mida el tiempo de la convulsión. Es información útil para los servicios de emergencia.',
          en: '6. Time the seizure. This is useful information for emergency services.',
        },
      },
      {
        text: {
          es: '7. Llame a emergencias (107) si: la convulsión dura más de 5 minutos, la persona tiene dificultad para respirar o se pone azul, ocurre en el agua, está herida, está embarazada, tiene una condición médica como diabetes, o es su primera convulsión.',
          en: '7. Call emergency services (e.g., 911) if: the seizure lasts longer than 5 minutes, the person has difficulty breathing or turns blue, it occurs in water, they are injured, pregnant, have a medical condition like diabetes, or it is their first seizure.',
        },
      },
      {
        text: {
          es: '8. Después de la convulsión, hable con la persona de manera calmada y tranquilizadora mientras recupera la conciencia. Puede estar confundida.',
          en: '8. After the seizure, speak to the person in a calm and reassuring manner as they regain consciousness. They may be confused.',
        },
      },
    ],
    note: {
      es: 'La persona puede sentirse confundida o somnolienta después de la convulsión. Quédese con ella hasta que esté completamente alerta y segura.',
      en: 'The person may feel confused or sleepy after the seizure. Stay with them until they are fully alert and safe.',
    },
  },
  {
    id: 'Desmayo',
    title: { es: 'Desmayo', en: 'Fainting' },
    icon: React.createElement(UserRound),
    shortDescription: {
      es: 'Respondiendo a una breve pérdida de conciencia.',
      en: 'Responding to a brief loss of consciousness.',
    },
    description: {
      es: 'El desmayo (síncope) es una pérdida temporal de la conciencia causada por una disminución del flujo sanguíneo al cerebro. Generalmente es breve y la persona se recupera por sí sola.',
      en: 'Fainting (syncope) is a temporary loss of consciousness caused by a decrease in blood flow to the brain. It is usually brief, and the person recovers on their own.',
    },
    steps: [
      {
        text: {
          es: '1. Si una persona se siente mareada, pálida o a punto de desmayarse, ayúdela a acostarse en el suelo inmediatamente. Si no es posible, que se siente con la cabeza entre las rodillas.',
          en: '1. If a person feels dizzy, pale, or about to faint, help them lie down on the floor immediately. If not possible, have them sit with their head between their knees.',
        },
      },
      {
        text: {
          es: '2. Si la persona ya se ha desmayado, colóquela boca arriba con cuidado. Verifique que esté respirando.',
          en: '2. If the person has already fainted, carefully place them on their back. Check that they are breathing.',
        },
        image: '/fainting_step1.png',
      },
      {
        text: {
          es: '3. Si respira, eleve sus piernas por encima del nivel del corazón (unos 30 cm) para mejorar el flujo sanguíneo al cerebro. No lo haga si sospecha una lesión.',
          en: '3. If they are breathing, elevate their legs above heart level (about 12 inches or 30 cm) to improve blood flow to the brain. Do not do this if you suspect an injury.',
        },
        image: '/fainting_step2.png',
      },
      {
        text: {
          es: '4. Afloje cualquier ropa apretada (cinturones, corbatas, cuellos). Asegúrese de que haya aire fresco.',
          en: '4. Loosen any tight clothing (belts, ties, collars). Ensure there is fresh air.',
        },
      },
      {
        text: {
          es: '5. La persona debería recuperar la conciencia en menos de un minuto. Si no lo hace, llame a emergencias (107) y prepárese para iniciar RCP si deja de respirar.',
          en: '5. The person should regain consciousness in less than a minute. If they do not, call emergency services (e.g., 911) and be prepared to start CPR if they stop breathing.',
        },
      },
      {
        text: {
          es: '6. Una vez que recupere la conciencia, no la deje levantar de inmediato. Debe permanecer acostada o sentada durante al menos 10-15 minutos para evitar otro desmayo.',
          en: '6. Once they regain consciousness, do not let them get up immediately. They should remain lying down or sitting for at least 10-15 minutes to prevent another fainting spell.',
        },
      },
      {
        text: {
          es: '7. No le dé nada de comer o beber hasta que se haya recuperado por completo.',
          en: '7. Do not give them anything to eat or drink until they have fully recovered.',
        },
      },
    ],
    note: {
      es: 'Aunque a menudo no es grave, un desmayo puede indicar un problema médico subyacente. Se debe recomendar a la persona que consulte a un médico, especialmente si es la primera vez que ocurre, si sucede repetidamente o si se acompaña de otros síntomas.',
      en: 'Although often not serious, fainting can indicate an underlying medical problem. The person should be advised to see a doctor, especially if it is the first time, it happens repeatedly, or it is accompanied by other symptoms.',
    },
  },
];

export const scenarios: Scenario[] = [
  {
    id: 'fainting',
    title: { es: 'Desmayo', en: 'Fainting' },
    description: {
      es: 'Simulación de cómo actuar cuando alguien se desmaya.',
      en: 'Simulation of how to act when someone faints.',
    },
    icon: React.createElement(UserRound),
    steps: [
      {
        image: '/fainting_step1.png',
        question: {
          es: 'Ves a alguien desplomarse. Cae al suelo pero parece que respira. ¿Qué haces primero?',
          en: 'You see someone collapse. They fall to the ground but seem to be breathing. What do you do first?',
        },
        options: [
          {
            text: { es: 'Elevar sus piernas.', en: 'Elevate their legs.' },
            isCorrect: true,
            feedback: {
              es: '¡Correcto! Elevar las piernas ayuda a que la sangre fluya de vuelta al cerebro.',
              en: 'Correct! Elevating the legs helps blood flow back to the brain.',
            },
          },
          {
            text: { es: 'Darle agua.', en: 'Give them water.' },
            isCorrect: false,
            feedback: {
              es: 'Incorrecto. Nunca le des líquidos a alguien que está inconsciente o semi-consciente.',
              en: 'Incorrect. Never give liquids to someone who is unconscious or semi-conscious.',
            },
          },
          {
            text: {
              es: 'Sacudirlo para que despierte.',
              en: 'Shake them to wake them up.',
            },
            isCorrect: false,
            feedback: {
              es: 'Incorrecto. No lo sacudas, podrías causar una lesión si ha sufrido una caída.',
              en: 'Incorrect. Do not shake them, you could cause an injury if they have fallen.',
            },
          },
        ],
      },
      {
        image: '/fainting_step2.png',
        question: {
          es: 'La persona recupera la consciencia después de un minuto. ¿Qué haces ahora?',
          en: 'The person regains consciousness after a minute. What do you do now?',
        },
        options: [
          {
            text: {
              es: 'Ayudarla a levantarse de inmediato.',
              en: 'Help them get up immediately.',
            },
            isCorrect: false,
            feedback: {
              es: 'Incorrecto. Levantarla muy rápido podría hacer que se desmaye de nuevo.',
              en: 'Incorrect. Getting them up too quickly could cause them to faint again.',
            },
          },
          {
            text: {
              es: 'Dejar que se siente y descanse por 10-15 minutos.',
              en: 'Let them sit and rest for 10-15 minutes.',
            },
            isCorrect: true,
            feedback: {
              es: '¡Exacto! Debe descansar para recuperarse completamente antes de moverse.',
              en: 'Exactly! They should rest to fully recover before moving.',
            },
          },
          {
            text: { es: 'Irte, ya está bien.', en: 'Leave, they are fine now.' },
            isCorrect: false,
            feedback: {
              es: 'Incorrecto. Debes quedarte con la persona hasta que esté completamente alerta y segura.',
              en: 'Incorrect. You should stay with the person until they are fully alert and safe.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'choking',
    title: { es: 'Atragantamiento', en: 'Choking' },
    description: {
      es: 'Aprende los pasos correctos para ayudar a alguien que se atraganta.',
      en: 'Learn the correct steps to help someone who is choking.',
    },
    icon: React.createElement(ShieldAlert),
    steps: [
      {
        image: '/choking_step1.png',
        question: {
          es: 'Una persona en tu mesa se agarra la garganta, no puede toser ni hablar. ¿Qué haces?',
          en: 'A person at your table clutches their throat, unable to cough or speak. What do you do?',
        },
        options: [
          {
            text: {
              es: 'Le das agua para que beba.',
              en: 'Give them water to drink.',
            },
            isCorrect: false,
            feedback: {
              es: 'Incorrecto. Darle líquidos puede empeorar la obstrucción.',
              en: 'Incorrect. Giving liquids can worsen the obstruction.',
            },
          },
          {
            text: {
              es: 'Le das 5 golpes fuertes en la espalda.',
              en: 'Give 5 strong back blows.',
            },
            isCorrect: true,
            feedback: {
              es: '¡Correcto! Es el primer paso para intentar desalojar el objeto.',
              en: 'Correct! This is the first step to try to dislodge the object.',
            },
          },
          {
            text: {
              es: 'Llamas a emergencias y esperas.',
              en: 'Call emergency services and wait.',
            },
            isCorrect: false,
            feedback: {
              es: 'Incorrecto. Debes actuar de inmediato mientras alguien más llama a emergencias.',
              en: 'Incorrect. You must act immediately while someone else calls for help.',
            },
          },
        ],
      },
      {
        image: '/choking_step2.png',
        question: {
          es: 'Los golpes en la espalda no funcionan. La persona sigue sin poder respirar. ¿Cuál es el siguiente paso?',
          en: 'The back blows are not working. The person still cannot breathe. What is the next step?',
        },
        options: [
          {
            text: {
              es: 'Intentar sacar el objeto con tus dedos.',
              en: 'Try to remove the object with your fingers.',
            },
            isCorrect: false,
            feedback: {
              es: 'Incorrecto. Podrías empujar el objeto más adentro. Solo hazlo si puedes ver el objeto claramente.',
              en: 'Incorrect. You could push the object further in. Only do this if you can clearly see the object.',
            },
          },
          {
            text: {
              es: 'Realizar 5 compresiones abdominales (Maniobra de Heimlich).',
              en: 'Perform 5 abdominal thrusts (Heimlich Maneuver).',
            },
            isCorrect: true,
            feedback: {
              es: '¡Muy bien! Debes alternar 5 golpes en la espalda con 5 compresiones abdominales.',
              en: 'Very good! You should alternate 5 back blows with 5 abdominal thrusts.',
            },
          },
          {
            text: { es: 'Iniciar RCP.', en: 'Start CPR.' },
            isCorrect: false,
            feedback: {
              es: 'Incorrecto. La RCP solo se inicia si la persona queda inconsciente.',
              en: 'Incorrect. CPR is only started if the person becomes unconscious.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'seizure',
    title: { es: 'Convulsiones', en: 'Seizures' },
    description: {
      es: 'Practica cómo mantener a salvo a alguien durante una convulsión.',
      en: 'Practice how to keep someone safe during a seizure.',
    },
    icon: React.createElement(Zap),
    steps: [
      {
        image: '/seizure_step1.png',
        question: {
          es: 'Alguien cae al suelo y comienza a tener espasmos violentos. ¿Qué es lo más importante que debes hacer?',
          en: 'Someone falls to the ground and begins to have violent spasms. What is the most important thing to do?',
        },
        options: [
          {
            text: {
              es: 'Sujetar a la persona para detener los movimientos.',
              en: 'Hold the person down to stop the movements.',
            },
            isCorrect: false,
            feedback: {
              es: 'Incorrecto. Nunca sujetes a alguien durante una convulsión, podrías lastimarla.',
              en: 'Incorrect. Never hold someone down during a seizure, you could injure them.',
            },
          },
          {
            text: {
              es: 'Poner algo en su boca para que no se muerda la lengua.',
              en: 'Put something in their mouth so they don’t bite their tongue.',
            },
            isCorrect: false,
            feedback: {
              es: '¡Peligroso y incorrecto! Esto puede causar lesiones graves en la boca o los dientes.',
              en: 'Dangerous and incorrect! This can cause serious injury to the mouth or teeth.',
            },
          },
          {
            text: {
              es: 'Apartar los objetos cercanos y poner algo suave bajo su cabeza.',
              en: 'Move nearby objects away and place something soft under their head.',
            },
            isCorrect: true,
            feedback: {
              es: '¡Excelente! Tu prioridad es proteger a la persona de lesiones.',
              en: 'Excellent! Your priority is to protect the person from injury.',
            },
          },
        ],
      },
      {
        image: '/seizure_step2.png',
        question: {
          es: 'La convulsión dura 4 minutos y luego se detiene. La persona está confundida. ¿Qué haces ahora?',
          en: 'The seizure lasts 4 minutes and then stops. The person is confused. What do you do now?',
        },
        options: [
          {
            text: {
              es: 'Girar a la persona suavemente hacia un lado.',
              en: 'Gently turn the person onto their side.',
            },
            isCorrect: true,
            feedback: {
              es: '¡Correcto! Esto ayuda a mantener sus vías respiratorias despejadas mientras se recupera.',
              en: 'Correct! This helps keep their airway clear while they recover.',
            },
          },
          {
            text: { es: 'Darle algo de beber.', en: 'Give them something to drink.' },
            isCorrect: false,
            feedback: {
              es: 'Incorrecto. No le des nada de comer o beber hasta que esté completamente despierta y alerta.',
              en: 'Incorrect. Do not give them anything to eat or drink until they are fully awake and alert.',
            },
          },
          {
            text: {
              es: 'Dejarla sola para que descanse.',
              en: 'Leave them alone to rest.',
            },
            isCorrect: false,
            feedback: {
              es: 'Incorrecto. Debes quedarte con la persona hasta que esté completamente recuperada o hasta que llegue ayuda médica.',
              en: 'Incorrect. You should stay with the person until they have fully recovered or until medical help arrives.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'cpr',
    title: { es: 'RCP', en: 'CPR' },
    description: {
      es: 'Aprende a realizar la reanimación cardiopulmonar.',
      en: 'Learn how to perform cardiopulmonary resuscitation.',
    },
    icon: React.createElement(HeartPulse),
    steps: [
      {
        image: '/cpr_step1.png',
        question: {
          es: 'Encuentras a una persona inconsciente que no respira. Ya has llamado a emergencias. ¿Dónde colocas tus manos para iniciar las compresiones?',
          en: 'You find an unconscious person who is not breathing. You have already called for emergency services. Where do you place your hands to start compressions?',
        },
        options: [
          {
            text: {
              es: 'En la parte superior del abdomen.',
              en: 'On the upper abdomen.',
            },
            isCorrect: false,
            feedback: {
              es: 'Incorrecto. Las compresiones deben hacerse sobre el pecho para ser efectivas.',
              en: 'Incorrect. Compressions must be done on the chest to be effective.',
            },
          },
          {
            text: {
              es: 'En el centro del pecho, sobre el esternón.',
              en: 'In the center of the chest, on the breastbone.',
            },
            isCorrect: true,
            feedback: {
              es: '¡Perfecto! Esa es la ubicación correcta para bombear el corazón eficazmente.',
              en: 'Perfect! That is the correct location to pump the heart effectively.',
            },
          },
          {
            text: {
              es: 'Sobre el lado izquierdo del pecho, donde está el corazón.',
              en: 'On the left side of the chest, where the heart is.',
            },
            isCorrect: false,
            feedback: {
              es: 'Incorrecto. Las manos deben estar en el centro del pecho para una compresión adecuada.',
              en: 'Incorrect. Hands should be in the center of the chest for proper compression.',
            },
          },
        ],
      },
      {
        image: '/cpr_step2.png',
        question: {
          es: 'Estás haciendo compresiones. ¿A qué ritmo y profundidad debes hacerlo?',
          en: 'You are doing compressions. At what rate and depth should you do them?',
        },
        options: [
          {
            text: {
              es: 'Tan rápido y fuerte como puedas.',
              en: 'As fast and as hard as you can.',
            },
            isCorrect: false,
            feedback: {
              es: 'Incorrecto. Hay un ritmo y profundidad específicos para maximizar la eficacia y minimizar el daño.',
              en: 'Incorrect. There is a specific rate and depth to maximize effectiveness and minimize harm.',
            },
          },
          {
            text: {
              es: 'A un ritmo de 100-120 por minuto, y al menos 5 cm de profundidad.',
              en: 'At a rate of 100-120 per minute, and at least 5 cm deep.',
            },
            isCorrect: true,
            feedback: {
              es: '¡Correcto! Este es el ritmo y la profundidad recomendados por las guías internacionales.',
              en: 'Correct! This is the rate and depth recommended by international guidelines.',
            },
          },
          {
            text: {
              es: 'A un ritmo de 60 por minuto, y unos 2 cm de profundidad.',
              en: 'At a rate of 60 per minute, and about 2 cm deep.',
            },
            isCorrect: false,
            feedback: {
              es: 'Incorrecto. Eso es demasiado lento y superficial para ser efectivo.',
              en: 'Incorrect. That is too slow and shallow to be effective.',
            },
          },
        ],
      },
    ],
  },
];

export const quizTopics: QuizTopic[] = [
  {
    id: 'RCP',
    title: { es: 'RCP', en: 'CPR' },
    description: {
      es: 'Pon a prueba tus conocimientos sobre Reanimación Cardiopulmonar.',
      en: 'Test your knowledge on Cardiopulmonary Resuscitation.',
    },
    icon: React.createElement(HeartPulse),
  },
  {
    id: 'Atragantamiento',
    title: { es: 'Atragantamiento', en: 'Choking' },
    description: {
      es: 'Aprende cómo actuar cuando alguien se está ahogando.',
      en: 'Learn how to act when someone is choking.',
    },
    icon: React.createElement(ShieldAlert),
  },
  {
    id: 'Convulsiones',
    title: { es: 'Convulsiones', en: 'Seizures' },
    description: {
      es: 'Evalúa tu conocimiento sobre cómo asistir en una convulsión.',
      en: 'Assess your knowledge on how to assist in a seizure.',
    },
    icon: React.createElement(Zap),
  },
  {
    id: 'Desmayo',
    title: { es: 'Desmayo', en: 'Fainting' },
    description: {
      es: 'Reconoce y responde a una persona que se desmaya.',
      en: 'Recognize and respond to a person who faints.',
    },
    icon: React.createElement(UserRound),
  },
];
