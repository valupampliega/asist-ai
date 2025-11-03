import {z} from 'zod';

export type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
};

export const TextToSpeechInputSchema = z.object({
  text: z.string().describe('The text to convert to speech.'),
});
export type TextToSpeechInput = z.infer<typeof TextToSpeechInputSchema>;

export const TextToSpeechOutputSchema = z.object({
  audio: z
    .string()
    .describe(
      "A data URI representing the WAV audio file, e.g., 'data:audio/wav;base64,...'"
    ),
});
export type TextToSpeechOutput = z.infer<typeof TextToSpeechOutputSchema>;

// Firestore Data Structures

export interface UserProfile {
  fullName: string;
  dni: string;
  dateOfBirth: string; // Stored as ISO string e.g. "YYYY-MM-DD"
  address: string;
  mobilePhone: string;
  landlinePhone: string;
  healthInsurance: string;
  insuranceMemberId: string;
  bloodType: string;
  preExistingCondition: string;
}

export interface EmergencyContact {
  name: string;
  phone: string;
}

export interface QuizScores {
  [topic: string]: {
    score: number;
    total: number;
  };
}

export interface UserProgress {
  userId: string;
  profile: UserProfile;
  emergencyContacts: EmergencyContact[];
  quizScores: QuizScores;
  completedScenarioTopics: string[];
  completedGames: string[];
  tutorialCompleted: boolean;
}

export interface EmergencyLog {
  id: string;
  userId: string;
  timestamp: any; // Firestore ServerTimestamp
  eventType: 'call' | 'sms' | 'hospital_search';
  details: object;
}
