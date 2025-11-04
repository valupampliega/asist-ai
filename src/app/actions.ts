'use server';

import {
  getEmergencyInstructions,
} from '@/ai/flows/emergency-instructions-from-prompt';
import {
  generateQuizQuestions,
} from '@/ai/flows/generate-quiz-questions';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import type { TextToSpeechInput, Message, EmergencyInstructionsInput, EmergencyInstructionOutput, GenerateQuizQuestionsInput, GenerateQuizQuestionsOutput, Language } from '@/lib/types';
import { learningContent } from '@/lib/data';
import { logEmergencyChat } from '@/lib/firestore';
import { findNearbyHospitals } from '@/ai/flows/find-nearby-hospitals';

export async function getEmergencyInstructionsAction(
  input: EmergencyInstructionsInput
): Promise<
  | { success: true; data: EmergencyInstructionOutput }
  | { success: false; error: string }
> {
  try {
    const output = await getEmergencyInstructions(input);
    return { success: true, data: output };
  } catch (error: any) {
    console.error('Error in getEmergencyInstructionsAction:', error);
    return {
      success: false,
      error:
        error.message ||
        'Error al obtener las instrucciones de emergencia. Por favor, inténtalo de nuevo.',
    };
  }
}


export async function generateQuizQuestionsAction(
  input: GenerateQuizQuestionsInput
): Promise<
  | { success: true; data: GenerateQuizQuestionsOutput }
  | { success: false; error: string }
> {
  try {
    const { topic, numQuestions, language } = input;
    // Find the relevant content for the topic
    const topicContent = learningContent.find((c) =>
      c.id.toLowerCase() === topic.toLowerCase()
    );

    if (!topicContent) {
      throw new Error(`No content found for topic: ${topic}`);
    }

    const contentString = `${topicContent.title[language]}. ${
      topicContent.description[language]
    }. Steps: ${topicContent.steps
      .map((s) => s.text[language])
      .join('. ')}. Note: ${topicContent.note?.[language] || ''}`;

    const output = await generateQuizQuestions({
      topic: topic,
      numQuestions: numQuestions,
      content: contentString,
      language: language
    });
    return { success: true, data: output };
  } catch (error: any) {
    console.error(error);
    return {
      success: false,
      error: error.message || 'Failed to generate quiz questions. Please try again.',
    };
  }
}

export async function textToSpeechAction(input: TextToSpeechInput) {
  try {
    const output = await textToSpeech(input);
    return { success: true, data: output };
  } catch (error) {
    console.error('Text-to-speech error:', error);
    return {
      success: false,
      error: 'No se pudo generar el audio. Inténtalo de nuevo.',
    };
  }
}

interface LogEmergencyChatInput {
  userId: string;
  logId?: string; // Optional: If updating an existing log
  initialPrompt?: string; // On creation
  chatHistory?: Message[]; // On update
}

export async function logEmergencyChatAction(input: LogEmergencyChatInput) {
  try {
    const logId = await logEmergencyChat(input);
    return { success: true, logId };
  } catch (error: any) {
    console.error('Error logging emergency chat:', error.message);
    return {
      success: false,
      error: 'Failed to log emergency chat.',
    };
  }
}

export async function findNearbyHospitalsAction(location: {
  latitude: number;
  longitude: number;
}) {
  try {
    const mapsUrl = await findNearbyHospitals(location);
    return { success: true, url: mapsUrl };
  } catch (error: any) {
    console.error('Error finding nearby hospitals:', error);
    return {
      success: false,
      error:
        error.message || 'No se pudieron encontrar hospitales cercanos.',
    };
  }
}
