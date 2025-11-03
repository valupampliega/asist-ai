'use server';

/**
 * @fileOverview An AI agent that provides emergency instructions based on a prompt.
 *
 * - getEmergencyInstructions - A function that generates emergency instructions from a prompt.
 * - EmergencyInstructionsInput - The input type for the getEmergencyInstructions function.
 * - EmergencyInstructionsOutput - The return type for the getEmergencyInstructions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EmergencyInstructionsInputSchema = z.object({
  emergencyDescription: z
    .string()
    .describe('A description of the emergency situation.'),
  locale: z.string().describe("The user's locale, e.g., 'es-ES' or 'en-US'"),
});
export type EmergencyInstructionsInput = z.infer<
  typeof EmergencyInstructionsInputSchema
>;

const EmergencyInstructionsOutputSchema = z.object({
  instructions: z
    .string()
    .describe('Step-by-step instructions for the emergency situation.'),
});
export type EmergencyInstructionsOutput = z.infer<
  typeof EmergencyInstructionsOutputSchema
>;

const examples = [
  {
    input: {
      emergencyDescription:
        'Una persona se está atragantando pero todavía puede toser con fuerza.',
      locale: 'es',
    },
    output: {
      instructions:
        '1. Anímale a seguir tosiendo.\n2. No realices la maniobra de Heimlich ni le des golpes en la espalda si todavía puede toser.\n3. Mantente alerta por si su estado empeora.',
    },
  },
  {
    input: {
      emergencyDescription:
        'Un adulto se desmayó pero sigue respirando. No responde.',
      locale: 'es',
    },
    output: {
      instructions:
        '1. Acuéstalo boca arriba y elévale las piernas por encima del nivel del corazón.\n2. Afloja cualquier ropa ajustada.\n3. Llama a emergencias si no recupera el conocimiento en un minuto.',
    },
  },
  {
    input: {
      emergencyDescription:
        'Alguien tiene una quemadura leve por tocar una sartén caliente. La piel está roja pero no hay ampollas.',
      locale: 'es',
    },
    output: {
      instructions:
        '1. Enfría la quemadura inmediatamente con agua corriente fría durante al menos 10 minutos. No uses hielo.\n2. Cúbrela con un vendaje estéril y no apliques cremas ni aceites.',
    },
  },
];

export async function getEmergencyInstructions(
  input: EmergencyInstructionsInput
): Promise<EmergencyInstructionsOutput> {
  return emergencyInstructionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'emergencyInstructionsPrompt',
  input: {schema: EmergencyInstructionsInputSchema},
  output: {schema: EmergencyInstructionsOutputSchema},
  prompt: `You are a first aid expert. Your only function is to provide clear, step-by-step instructions for the following medical emergency. You must be extremely concise. Use a numbered list.

The user's locale is {{locale}}. You MUST respond in the language of that locale.

Emergency: "{{emergencyDescription}}"

Your response MUST be a valid JSON object that conforms to the output schema.`,
  examples,
});

const emergencyInstructionsFlow = ai.defineFlow(
  {
    name: 'emergencyInstructionsFlow',
    inputSchema: EmergencyInstructionsInputSchema,
    outputSchema: EmergencyInstructionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('The AI model could not process the request.');
    }
    return output;
  }
);
