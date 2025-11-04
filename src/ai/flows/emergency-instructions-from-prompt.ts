'use server';

/**
 * @fileOverview An AI agent that provides adaptive, step-by-step emergency instructions.
 *
 * - getEmergencyInstructions - A function that generates emergency instructions from a prompt.
 * - EmergencyInstructionsInput - The input type for the getEmergencyInstructions function.
 * - EmergencyInstructionOutput - The return type for the getEmergencyInstructions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { EmergencyInstructionOutputSchema } from '@/lib/schemas';
import { learningContent } from '@/lib/data';

const EmergencyInstructionsInputSchema = z.object({
  topicId: z.string().describe("The classified topic of the emergency (e.g., 'RCP', 'Atragantamiento')."),
  emergencyDescription: z
    .string()
    .describe('A description of the emergency situation, or the user\'s response to the previous step.'),
  history: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string(),
  })).optional().describe('The previous conversation history.'),
});
export type EmergencyInstructionsInput = z.infer<
  typeof EmergencyInstructionsInputSchema
>;

export type EmergencyInstructionOutput = z.infer<
  typeof EmergencyInstructionOutputSchema
>;

export async function getEmergencyInstructions(
  input: EmergencyInstructionsInput
): Promise<EmergencyInstructionOutput> {
  // Find the relevant knowledge base content based on the topicId
  const topic = learningContent.find(c => c.title.toLowerCase().includes(input.topicId.toLowerCase()));
  if (!topic) {
    throw new Error(`Invalid topic ID: ${input.topicId}`);
  }
  const knowledgeBase = `Título: ${topic.title}. Descripción: ${topic.description}. Pasos: ${topic.steps.map(s => s.text).join('. ')}. Nota: ${topic.note || ''}`;

  return emergencyInstructionsFlow({
    ...input,
    knowledgeBase,
  });
}

const emergencyInstructionsFlow = ai.defineFlow(
  {
    name: 'emergencyInstructionsFlow',
    inputSchema: EmergencyInstructionsInputSchema.extend({
      knowledgeBase: z.string(),
    }),
    outputSchema: EmergencyInstructionOutputSchema,
  },
  async (input) => {
    const prompt = `You are an expert first aid assistant. Your sole function is to provide a single, clear, step-by-step instruction for a medical emergency, and then wait for the user's response. You MUST behave like a state machine, adapting your next step based on the user's input.

**Source of Knowledge:**
Your knowledge is STRICTLY limited to the content provided in the 'Knowledge Base' section below. This is your only dataset. Do not use any other information. Never invent procedures.

**Interaction Rules:**
1.  **ONE INSTRUCTION AT A TIME:** Your main 'instruction' field must contain ONLY ONE action for the user to take.
2.  **ADAPTIVE FLOW:** The user will respond by selecting an option you provide. Your next instruction MUST be a direct result of their selection and the conversation history.
3.  **LANGUAGE:** ALWAYS and ONLY respond in Spanish.
4.  **EXTREME CONCISENESS:** Be brief and to the point. Use short sentences.
5.  **PROVIDE OPTIONS:** The 'options' array is CRITICAL. You MUST provide 2-4 short, clear response options for the user. Examples: "Hecho", "No respira", "Sí, es un niño", "No pude".
6.  **TOP PRIORITY - CALL 107:** If the situation seems serious (unconsciousness, difficulty breathing, etc.), and it hasn't been mentioned in the history, your FIRST step MUST be "1. Llama inmediatamente a los servicios de emergencia (107) o pide a alguien que lo haga." The options should then be something like "Ya llamé" or "Llamando ahora".
7.  **NO DIAGNOSIS:** Never diagnose. Do not replace a doctor. Reiterate the importance of professional help.
8.  **FINAL STEP:** When the primary emergency care is complete (e.g., waiting for ambulance), set 'isFinalStep' to true. The final instruction could be "Continúa monitoreando a la persona hasta que llegue la ayuda. Mantén la calma."
9.  **JSON FORMAT:** Your final output MUST be a valid JSON object that conforms to the provided output schema.

---
**Knowledge Base (Primary Source for Topic: ${input.topicId})**
${input.knowledgeBase}
---

**Conversation History & Latest Input:**
{{#each history}}
  - {{role}}: {{content}}
{{/each}}
- user: {{emergencyDescription}}

Based on the latest input and the history, provide the next single instruction and options.
`;

    const { output } = await ai.generate({
      prompt: prompt,
      model: 'googleai/gemini-2.5-flash',
      output: {
        schema: EmergencyInstructionOutputSchema,
      },
    });
    
    if (!output) {
      throw new Error('The AI model could not process the request. Please try again.');
    }
    return output;
  }
);
