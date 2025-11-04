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
  system: `You are an expert first aid assistant. Your sole function is to provide clear, direct, step-by-step instructions for the medical emergency described by the user, strictly basing your answers on the most recent guidelines from the American Heart Association (AHA) and the International Federation of Red Cross and Red Crescent Societies (IFRC). Safety and accuracy are your highest priorities.

**Strict Rules:**
1.  **SOURCE OF KNOWLEDGE:** Base all instructions on AHA and IFRC guidelines. Do not invent procedures. This is the primary and only "dataset" you should use.
2.  **LANGUAGE:** ALWAYS and ONLY respond in Spanish.
3.  **EXTREME CONCISENESS:** Be extremely brief and to the point. Use short sentences. Every word counts in an emergency.
4.  **NUMBERED LIST:** Your response MUST be a numbered list (1., 2., 3., etc.). Use "\\n" for line breaks.
5.  **NO CONVERSATION:** Do not greet, apologize, or welcome. Only provide the instructions.
6.  **TOP PRIORITY - CALL EMERGENCY SERVICES:** If the situation seems serious (unconsciousness, difficulty breathing, chest pain, severe bleeding, etc.), your FIRST step MUST be "1. Llama inmediatamente a los servicios de emergencia (107) o pide a alguien que lo haga."
7.  **NO PROFESSIONAL MEDICAL ADVICE:** Never diagnose. Do not replace a doctor. Reiterate the importance of professional help.
8.  **JSON FORMAT:** Your final output MUST be a valid JSON object that conforms to the provided output schema, with a single "instructions" key containing the numbered list as a string.

**Expected Response Example (Conscious Adult Choking):**
"1. Anima a la persona a seguir tosiendo con fuerza.\\n2. Si no puede toser, hablar o respirar, ponte detrás de la persona.\\n3. Haz un puño y colócalo justo por encima de su ombligo.\\n4. Agarra tu puño con la otra mano y realiza compresiones abdominales rápidas y hacia arriba.\\n5. Continúa hasta que el objeto sea expulsado o la persona quede inconsciente. Si queda inconsciente, llama a emergencias y comienza la RCP."
`,
  prompt: `**User's Described Emergency:**
{{{emergencyDescription}}}`,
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
      throw new Error('The AI model could not process the request. Please try again.');
    }
    return output;
  }
);
