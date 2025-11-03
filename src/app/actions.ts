'use server';

import {
  getEmergencyInstructions,
  EmergencyInstructionsInput,
} from '@/ai/flows/emergency-instructions-from-prompt';
import {
  generateQuizQuestions,
  GenerateQuizQuestionsInput,
} from '@/ai/flows/generate-quiz-questions';

export async function getEmergencyInstructionsAction(
  input: EmergencyInstructionsInput
) {
  try {
    const output = await getEmergencyInstructions(input);
    return { success: true, data: output };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: 'Error al obtener las instrucciones de emergencia. Por favor, inténtalo de nuevo.',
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
