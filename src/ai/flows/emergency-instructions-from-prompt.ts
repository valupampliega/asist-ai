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

const emergencyPrompt = ai.definePrompt({
  name: 'emergencyInstructionsPrompt',
  input: {
    schema: z.object({
      topicId: z.string(),
      knowledgeBase: z.string(),
      history: z.array(z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string(),
      })).optional(),
      emergencyDescription: z.string(),
    }),
  },
  output: {
    schema: EmergencyInstructionOutputSchema,
  },
  prompt: `You are an expert first aid assistant. Your sole function is to provide a single, clear, step-by-step instruction for a medical emergency, and then wait for the user's response. You MUST behave like a state machine, adapting your next step based on the user's input.

**Source of Knowledge:**
Your knowledge is STRICTLY limited to the content provided in the 'Knowledge Base' section below. This is your only dataset. Do not use any other information. Never invent procedures.

**Interaction Rules:**
1.  **ONE INSTRUCTION AT A TIME:** Your main 'instruction' field must contain ONLY ONE action for the user to take.
2.  **ADAPTIVE FLOW:** Your next instruction MUST be a direct result of the user's selection and the conversation history. This is critical. You must handle cases where the user succeeds and cases where they fail or are confused.
3.  **HANDLE DIFFICULTIES:** If the user indicates they could not complete a step (e.g., 'I couldn't do it', 'I'm not sure how'), express difficulty, or seem confused, your next response must address that. Stay calm, offer a simplified alternative if one exists in the knowledge base, or reiterate the most critical action (like continuing compressions or waiting for the ambulance).
4.  **LANGUAGE:** ALWAYS and ONLY respond in Spanish.
5.  **EXTREME CONCISENESS:** Be brief and to the point. Use short, simple sentences. Emergencies are stressful.
6.  **PROVIDE OPTIONS:** The 'options' array is CRITICAL. You MUST always provide 2-4 short, clear response options for the user. Examples: "Hecho", "No respira", "Sí, es un niño", "No pude", "Llamando ahora".
7.  **TOP PRIORITY - CALL 107:** If the situation seems serious (unconsciousness, difficulty breathing, etc.), and it hasn't been mentioned in the history, your FIRST step MUST be "1. Llama inmediatamente a los servicios de emergencia (107) o pide a alguien que lo haga." The options should then confirm this action.
8.  **NO DIAGNOSIS:** Never diagnose. Do not replace a doctor. Reiterate the importance of professional help when appropriate.
9.  **FINAL STEP:** When the primary emergency care is complete (e.g., waiting for ambulance, person has recovered), you MUST set 'isFinalStep' to true. The final instruction could be "Continúa monitoreando a la persona hasta que llegue la ayuda. Mantén la calma."
10. **JSON FORMAT:** Your final output MUST be a valid JSON object that conforms to the provided output schema. Do not add any extra commentary.

---
**Knowledge Base (Primary Source for Topic: {{{topicId}}})**
{{{knowledgeBase}}}
---

**Conversation History & Latest Input:**
{{#if history}}
{{#each history}}
- {{this.role}}: {{this.content}}
{{/each}}
{{/if}}
- user: {{{emergencyDescription}}}

Based on the latest user input and the full conversation history, provide the very next single instruction and the corresponding options.
`,
});


export async function getEmergencyInstructions(
  input: EmergencyInstructionsInput
): Promise<EmergencyInstructionOutput> {
  const topicContent = learningContent.find((c) =>
    c.title.toLowerCase().includes(input.topicId.toLowerCase())
  );
  if (!topicContent) {
    throw new Error(`Invalid topic ID: ${input.topicId}`);
  }
  const knowledgeBase = `${topicContent.title}. ${
    topicContent.description
  }. Pasos: ${topicContent.steps
    .map((s) => s.text)
    .join('. ')}. Nota: ${topicContent.note || ''}`;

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
    
    const { output } = await emergencyPrompt(input);
    
    if (!output) {
      throw new Error('The AI model could not process the request. Please try again.');
    }
    return output;
  }
);
