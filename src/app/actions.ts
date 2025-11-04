'use server';

import {
  getEmergencyInstructions,
  EmergencyInstructionsInput,
} from '@/ai/flows/emergency-instructions-from-prompt';
import {
  generateQuizQuestions,
  GenerateQuizQuestionsInput,
} from '@/ai/flows/generate-quiz-questions';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import type { TextToSpeechInput } from '@/lib/types';

export async function getEmergencyInstructionsAction(
  input: EmergencyInstructionsInput
) {
  try {
    const output = await getEmergencyInstructions(input);
    return { success: true, data: output };
  } catch (error: any) {
    console.error('Error in getEmergencyInstructionsAction:', error);
    return {
      success: false,
      error:
        error.message || 'Error al obtener las instrucciones de emergencia. Por favor, inténtalo de nuevo.',
    };
  }
}

export async function generateQuizQuestionsAction(
  input: GenerateQuizQuestionsInput
) {
  try {
    const output = await generateQuizQuestions(input);
    return { success: true, data: output };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: 'Failed to generate quiz questions. Please try again.',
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
