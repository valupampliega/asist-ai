'use server';

import {
  getEmergencyInstructions,
  EmergencyInstructionsInput,
  EmergencyInstructionOutput,
} from '@/ai/flows/emergency-instructions-from-prompt';
import {
  generateQuizQuestions,
  GenerateQuizQuestionsInput,
} from '@/ai/flows/generate-quiz-questions';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import type { TextToSpeechInput, Message } from '@/lib/types';
import { learningContent } from '@/lib/data';
import { logEmergencyChat } from '@/lib/firestore';
import { findNearbyHospitals } from '@/ai/flows/find-nearby-hospitals';
import { classifyEmergency } from '@/ai/flows/classify-emergency';

export async function getEmergencyInstructionsAction(
  input: Omit<EmergencyInstructionsInput, 'topicId'>
): Promise<
  { success: true; data: EmergencyInstructionOutput } | { success: false; error: string }
> {
  try {
    // Step 1: Classify the emergency to get a topicId
    const classificationResult = await classifyEmergency({
      emergencyDescription: input.emergencyDescription,
    });
    const { topicId } = classificationResult;

    // Step 2: Call the instruction flow with the determined topicId
    const output = await getEmergencyInstructions({
      ...input,
      topicId,
    });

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
) {
  try {
    // Find the relevant content for the topic
    const topicContent = learningContent.find((c) =>
      c.title.toLowerCase().includes(input.topic.toLowerCase())
    );

    if (!topicContent) {
      throw new Error(`No content found for topic: ${input.topic}`);
    }

    const contentString = `${topicContent.title}. ${
      topicContent.description
    }. Steps: ${topicContent.steps
      .map((s) => s.text)
      .join('. ')}. Note: ${topicContent.note || ''}`;

    const output = await generateQuizQuestions({
      topic: input.topic,
      numQuestions: input.numQuestions,
      content: contentString,
    });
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
  } catch (error) {
    console.error('Error logging emergency chat:', error);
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
