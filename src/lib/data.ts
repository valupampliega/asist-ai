import React from 'react';
import { HeartPulse, Wind, ShieldAlert, UserRound } from 'lucide-react';

export const learningContent = [
  {
    title: 'CPR (Cardiopulmonary Resuscitation)',
    icon: React.createElement(HeartPulse),
    shortDescription: 'Hands-only chest compressions.',
    description:
      'CPR can help save a life during a cardiac arrest, when the heart stops beating. It involves chest compressions to keep blood circulating.',
    steps: [
      'Check for safety and responsiveness. Tap the person and shout, "Are you okay?"',
      'Call 911 or have someone else call.',
      'Place the heel of one hand on the center of the chest. Place your other hand on top.',
      'Push hard and fast, at a rate of 100 to 120 compressions per minute. Let the chest rise completely between compressions.',
      'Continue until medical help arrives or the person starts to breathe.',
    ],
    note: 'This guide is for adult hands-only CPR. Procedures for children and infants are different.',
  },
  {
    title: 'Choking (Abdominal Thrusts)',
    icon: React.createElement(Wind),
    shortDescription: 'Clearing a blocked airway.',
    description:
      'Abdominal thrusts (the Heimlich maneuver) can dislodge an object from a choking person\'s airway.',
    steps: [
      'Ask, "Are you choking?" If the person can\'t speak, cough, or breathe, they need help.',
      'Stand behind the person. Wrap your arms around their waist.',
      'Make a fist with one hand. Place it slightly above the person\'s navel.',
      'Grasp the fist with your other hand. Press hard into the abdomen with a quick, upward thrust.',
      'Repeat thrusts until the object is expelled or the person becomes unconscious.',
    ],
    note: 'If the person becomes unconscious, start CPR.',
  },
  {
    title: 'Seizure Response',
    icon: React.createElement(ShieldAlert),
    shortDescription: 'Keeping someone safe during a seizure.',
    description:
      'Knowing how to respond to a seizure can prevent injury and ensure the person gets the care they need.',
    steps: [
      'Ease the person to the floor and clear the area of hard or sharp objects.',
      'Turn the person gently onto one side to help them breathe.',
      'Place something soft under their head.',
      'Time the seizure. Call 911 if it lasts longer than 5 minutes or if the person has difficulty breathing afterwards.',
      'Do not hold the person down or put anything in their mouth.',
      'Stay with the person until the seizure ends and they are fully awake.',
    ],
    note: 'After the seizure, be reassuring and calm as the person may be confused.',
  },
  {
    title: 'Fainting (Syncope)',
    icon: React.createElement(UserRound),
    shortDescription: 'Responding to a brief loss of consciousness.',
    description:
      'Fainting is a temporary loss of consciousness. It happens when there isn\'t enough blood flow to the brain.',
    steps: [
      'If you feel faint, lie down or sit down with your head between your knees.',
      'If someone else faints, position them on their back.',
      'Check for breathing. If they are breathing, raise their legs above heart level (about 12 inches) to restore blood flow to the brain.',
      'Loosen any tight clothing.',
      'The person should regain consciousness in a minute or so. If they don\'t, call 911.',
      'Help the person sit up slowly after they recover.',
    ],
    note: 'Fainting can sometimes be a sign of a serious medical condition. Advise the person to see a doctor.',
  },
];
