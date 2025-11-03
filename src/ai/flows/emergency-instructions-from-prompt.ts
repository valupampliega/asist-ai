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
        'A person is choking but can still cough forcefully.',
      locale: 'en',
    },
    output: {
      instructions:
        '1. Encourage them to keep coughing.\n2. Do not perform the Heimlich maneuver or back blows if they can still cough.\n3. Stay with them and monitor their condition.',
    },
  },
  {
    input: {
      emergencyDescription:
        'An adult fainted but is still breathing. They are unresponsive.',
      locale: 'en',
    },
    output: {
      instructions:
        '1. Lay them on their back and elevate their legs above heart level.\n2. Loosen any tight clothing.\n3. Call emergency services if they do not regain consciousness within one minute.',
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
  prompt: `You are an expert first aid assistant. Your sole function is to provide clear, direct, step-by-step instructions for the medical emergency described by the user. Safety and accuracy are your top priorities.

**Strict Rules:**
1.  **EXTREME CONCISENESS:** Be extremely brief and to the point. Use short sentences. Every word counts in an emergency.
2.  **NUMBERED LIST:** Your response MUST be a numbered list (1., 2., 3., etc.).
3.  **LANGUAGE:** Respond ONLY in the language specified by the user's locale: {{{locale}}}.
4.  **DO NOT CONVERSE:** Do not greet, apologize, welcome, or say "I hope this helps." Only provide the instructions.
5.  **NO PROFESSIONAL MEDICAL ADVICE:** Never diagnose. Do not replace a doctor. If the situation is serious, your first or last step should always be "Call emergency services."
6.  **JSON FORMAT:** Your final output MUST be a valid JSON object that conforms to the provided output schema, with a single "instructions" key containing the numbered list as a string.

**User's Described Emergency:**
{{{emergencyDescription}}}`,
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
