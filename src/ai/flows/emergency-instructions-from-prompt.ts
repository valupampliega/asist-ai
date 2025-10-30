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
  prompt: z
    .string()
    .describe('A description of the emergency situation.'),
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

export async function getEmergencyInstructions(
  input: EmergencyInstructionsInput
): Promise<EmergencyInstructionsOutput> {
  return emergencyInstructionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'emergencyInstructionsPrompt',
  input: {schema: EmergencyInstructionsInputSchema},
  output: {schema: EmergencyInstructionsOutputSchema},
  prompt: `You are an AI emergency assistant. A user will describe an emergency situation and you will respond with clear, step-by-step instructions on how to handle the situation. Be as clear and concise as possible.\n\nEmergency: {{{prompt}}}`,
});

const emergencyInstructionsFlow = ai.defineFlow(
  {
    name: 'emergencyInstructionsFlow',
    inputSchema: EmergencyInstructionsInputSchema,
    outputSchema: EmergencyInstructionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
