'use server';

/**
 * @fileOverview An AI agent that classifies an emergency description into a predefined category.
 *
 * - classifyEmergency - A function that returns the most relevant emergency topic ID.
 * - ClassifyEmergencyInputSchema - The input type.
 * - ClassifyEmergencyOutputSchema - The output type.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { quizTopics } from '@/lib/data';

const topicIds = quizTopics.map(t => t.id);

const ClassifyEmergencyInputSchema = z.object({
  emergencyDescription: z
    .string()
    .describe('A description of the emergency situation.'),
});

const ClassifyEmergencyOutputSchema = z.object({
  topicId: z
    .enum(topicIds as [string, ...string[]])
    .describe('The single most relevant topic ID for the emergency.'),
});

export type ClassifyEmergencyInput = z.infer<
  typeof ClassifyEmergencyInputSchema
>;
export type ClassifyEmergencyOutput = z.infer<
  typeof ClassifyEmergencyOutputSchema
>;

export async function classifyEmergency(
  input: ClassifyEmergencyInput
): Promise<ClassifyEmergencyOutput> {
  return classifyEmergencyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'classifyEmergencyPrompt',
  input: { schema: ClassifyEmergencyInputSchema },
  output: { schema: ClassifyEmergencyOutputSchema },
  prompt: `You are an expert emergency classifier. Your only job is to analyze the user's description of a medical emergency and determine which of the following categories it belongs to. You must respond with only one of the provided topic IDs.

Available Topics and Keywords:
- RCP: For situations involving cardiac arrest, unresponsiveness, lack of breathing, no pulse, unconscious and not breathing.
- Atragantamiento: For situations where someone is choking, cannot breathe, has something blocking their airway, is gasping for air, or making choking sounds.
- Convulsiones: For situations involving seizures, shaking, tremors, convulsions, spasms, or fitting.
- Desmayo: For situations where someone has fainted, lost consciousness briefly, passed out, feels dizzy, or is about to faint.

Examples of user input and your required output:
- User: "Mi papá no respira" -> You MUST return: { "topicId": "RCP" }
- User: "No responde y no le siento el pulso" -> You MUST return: { "topicId": "RCP" }
- User: "Creo que se está ahogando con comida" -> You MUST return: { "topicId": "Atragantamiento" }
- User: "No puede respirar, tiene algo en la garganta" -> You MUST return: { "topicId": "Atragantamiento" }
- User: "Está temblando en el suelo sin control" -> You MUST return: { "topicId": "Convulsiones" }
- User: "Mi hermana está teniendo un ataque" -> You MUST return: { "topicId": "Convulsiones" }
- User: "se desvaneció de repente" -> You MUST return: { "topicId": "Desmayo" }
- User: "Se mareó y se cayó" -> You MUST return: { "topicId": "Desmayo" }

User's description: "{{emergencyDescription}}"

Return only the JSON object with the single most relevant topicId. Do not add any other text.`,
});

const classifyEmergencyFlow = ai.defineFlow(
  {
    name: 'classifyEmergencyFlow',
    inputSchema: ClassifyEmergencyInputSchema,
    outputSchema: ClassifyEmergencyOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Could not classify emergency.');
    }
    return output;
  }
);
