import { z } from 'zod';
import type { ReactNode } from 'react';
import type { Timestamp } from 'firebase/firestore';
import { EmergencyInstructionOutputSchema } from '@/lib/schemas';


export type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export type AssistantStep = z.infer<typeof EmergencyInstructionOutputSchema>;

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

// Gamification Types
export type Game = {
  id: string;
  level: number;
  title: string;
  description: string;
};

export type LearningStep = {
  text: string;
  image?: string;
};

export type ScenarioStep = {
  image: string;
  question: string;
  options: {
    text: string;
    isCorrect: boolean;
    feedback: string;
  }[];
};

export type Scenario = {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
  steps: ScenarioStep[];
};

export type QuizTopic = {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
};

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
  id?: string;
  name: string;
  phone: string;
}

export interface QuizScores {
  [topicId: string]: {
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

export interface EmergencyChatLog {
  id: string;
  userId: string;
  startedAt: Timestamp;
  initialPrompt: string;
  chatHistory: Message[];
}
