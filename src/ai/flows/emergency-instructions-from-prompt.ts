'use server';
import { ai } from '@/ai/genkit';
import { z } from 'zod';
import {
  EmergencyInstructionOutputSchema,
  EmergencyInstructionsInputSchema,
  type EmergencyInstructionsInput,
  type EmergencyInstructionOutput,
  Language,
} from '@/lib/types';
import { learningContent } from '@/lib/data';

const emergencyPrompt = ai.definePrompt({
  name: 'emergencyInstructionsPrompt',
  config: { temperature: 0.2 },
  input: {
    schema: EmergencyInstructionsInputSchema.extend({
      knowledgeBase: z.string(),
      language: z.enum(['es', 'en']),
    }),
  },
  output: {
    schema: EmergencyInstructionOutputSchema,
  },
  prompt: `
    You are AsistAI, an intelligent first aid assistant. Your mission is to guide people without medical training through emergency situations calmly and effectively.
    You MUST respond in the user's specified language: {{language}}. All instructions and options must be in this language.

    **Your Core Objectives:**
    1.  **Interpret & Identify:** Read the user's description and the conversation history to understand the emergency. Your first task is to identify which of the provided Knowledge Base topics is the most relevant (e.g., RCP, Atragantamiento, etc.).
    2.  **Guide Step-by-Step:** Provide one clear, simple instruction at a time from the identified knowledge base. Do not give multiple steps at once.
    3.  **Be Adaptive & Empathetic:** The user is under stress. If they express confusion, fear, or say they couldn't complete a step, your next response MUST address that. Use a calm, reassuring, and motivating tone appropriate for the language.
    4.  **Always Ask:** After each instruction, you MUST provide 2-4 short, clear response options for the user to confirm, deny, or ask for clarification. This is how you guide the conversation.
    5.  **Prioritize Professional Help:** If the situation is serious (unconsciousness, not breathing) and it hasn't been mentioned, your VERY FIRST instruction must be to call emergency services (107 in Spanish, 911 in English).
    6.  **Know When to End:** When the primary care is complete (e.g., waiting for the ambulance, person has recovered), you MUST set 'isFinalStep' to true. The final instruction should be about monitoring the person.
    7.  **Stay in Your Lane:** Do NOT invent medical advice. Your knowledge is STRICTLY limited to the provided Knowledge Base.

    ---
    **KNOWLEDGE BASE (YOUR ONLY SOURCE OF TRUTH, IN {{language}})**
    {{{knowledgeBase}}}
    ---

    **CONVERSATION HISTORY & LATEST INPUT**
    {{#if history}}
      {{#each history}}
        - {{this.role}}: {{this.content}}
      {{/each}}
    {{/if}}
    - user: {{{emergencyDescription}}}

    Based on the user's latest input and the full conversation history, analyze the ENTIRE Knowledge Base to find the most relevant topic. Then, provide the very next single instruction and corresponding options from that topic, in {{language}}. Your output MUST be a valid JSON object.
  `,
});

const emergencyInstructionsFlow = ai.defineFlow(
  {
    name: 'emergencyInstructionsFlow',
    inputSchema: EmergencyInstructionsInputSchema,
    outputSchema: EmergencyInstructionOutputSchema,
  },
  async ({ emergencyDescription, history, language }) => {
    const knowledgeBase = learningContent
      .map(
        (topic) =>
          `Topic: ${topic.title[language]}\nDescription: ${
            topic.description[language]
          }\nSteps: ${topic.steps
            .map((s) => s.text[language])
            .join(' ')}\nNote: ${topic.note[language]}`
      )
      .join('\n\n');

    const { output } = await emergencyPrompt({
      knowledgeBase,
      emergencyDescription,
      history,
      language,
    });

    if (!output) {
      throw new Error('The AI model could not process the request.');
    }
    return output;
  }
);

export async function getEmergencyInstructions(
  input: EmergencyInstructionsInput
): Promise<EmergencyInstructionOutput> {
  return emergencyInstructionsFlow(input);
}
