import { z } from 'zod';
import type { ReactNode } from 'react';
import type { Timestamp } from 'firebase/firestore';

export type Language = 'es' | 'en';

export type LocalizedString = {
  [key in Language]: string;
};

export type Message = {
  role: 'user' | 'assistant';
  content: string;
};

// Schema for AI-generated instructions
export const EmergencyInstructionOutputSchema = z.object({
  instruction: z
    .string()
    .describe(
      'The single, clear, step-by-step instruction for the current moment in the emergency situation. It must be concise and easy to follow under stress.'
    ),
  options: z
    .array(z.string())
    .describe(
      'A short array of button labels for the user to respond to the instruction. Examples: "Hecho", "No pude", "Sí", "No", "¿Y si es un bebé?". These options will be presented as buttons.'
    ),
  isFinalStep: z
    .boolean()
    .describe(
      'Set to true only if this is the very last instruction and the emergency flow is complete.'
    ),
});
export type AssistantStep = z.infer<typeof EmergencyInstructionOutputSchema>;
export type EmergencyInstructionOutput = z.infer<
  typeof EmergencyInstructionOutputSchema
>;

// Schema for the input to the emergency instruction flow
export const EmergencyInstructionsInputSchema = z.object({
  emergencyDescription: z
    .string()
    .describe(
      "The user's description of the emergency or their response to a previous step."
    ),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string(),
      })
    )
    .optional()
    .describe('The previous conversation history.'),
  language: z.enum(['es', 'en']).describe('The language for the AI response.'),
});
export type EmergencyInstructionsInput = z.infer<
  typeof EmergencyInstructionsInputSchema
>;

export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
};

// Schema for generating quiz questions
export const GenerateQuizQuestionsInputSchema = z.object({
  topic: z.string().describe('The topic for the quiz (e.g., "RCP", "Atragantamiento").'),
  content: z
    .string()
    .describe(
      'Content from the learning section to generate quiz questions from.'
    ),
  numQuestions: z
    .number()
    .min(1)
    .max(10)
    .default(5)
    .describe('The number of quiz questions to generate.'),
  language: z.enum(['es', 'en']).describe('The language for the quiz questions.'),
});
export type GenerateQuizQuestionsInput = z.infer<
  typeof GenerateQuizQuestionsInputSchema
>;

export const GenerateQuizQuestionsOutputSchema = z.object({
  questions: z
    .array(
      z.object({
        question: z.string().describe('The quiz question.'),
        options: z
          .array(z.string())
          .describe('An array of 4 possible answers.'),
        correctAnswer: z
          .string()
          .describe('The correct answer from the options array.'),
      })
    )
    .describe('An array of quiz questions.'),
});
export type GenerateQuizQuestionsOutput = z.infer<
  typeof GenerateQuizQuestionsOutputSchema
>;

// Schema for text-to-speech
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

// Gamification & Learning Content Types
export type LearningStep = {
  text: LocalizedString;
  image?: string;
};

export type LearningContent = {
  id: string;
  title: LocalizedString;
  icon: ReactNode;
  shortDescription: LocalizedString;
  description: LocalizedString;
  steps: LearningStep[];
  note: LocalizedString;
};

export type ScenarioStep = {
  image: string;
  question: LocalizedString;
  options: {
    text: LocalizedString;
    isCorrect: boolean;
    feedback: LocalizedString;
  }[];
};

export type Scenario = {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
  icon: ReactNode;
  steps: ScenarioStep[];
};

export type QuizTopic = {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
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
