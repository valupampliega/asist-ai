'use server';

/**
 * @fileOverview AsistAI: An intelligent first aid assistant.
 *
 * This file defines the core Genkit flow for AsistAI. It interprets a user's description
 * of a medical emergency, identifies the correct protocol from a validated knowledge base,
 * and provides adaptive, step-by-step guidance in an empathetic and clear manner.
 *
 * @module src/ai/flows/emergency-instructions-from-prompt
 *
 * @exported
 * - `getEmergencyInstructions`: The main function to call the AI flow.
 */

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

// The "Magic Prompt": This is where we define AsistAI's personality, rules, and goals.
const emergencyPrompt = ai.definePrompt({
  name: 'emergencyInstructionsPrompt',
  // Use a temperature of 0.2 for more deterministic and predictable responses.
  config: { temperature: 0.2 },
  // Define the input variables the prompt template will use.
  input: {
    schema: EmergencyInstructionsInputSchema.extend({
      knowledgeBase: z.string(),
      language: z.enum(['es', 'en']),
    }),
  },
  // Define the strict JSON output format we expect from the AI.
  output: {
    schema: EmergencyInstructionOutputSchema,
  },
  // The prompt template itself, written in Handlebars.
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

/**
 * The main Genkit flow for AsistAI.
 * It prepares the knowledge base and calls the master prompt.
 */
const emergencyInstructionsFlow = ai.defineFlow(
  {
    name: 'emergencyInstructionsFlow',
    inputSchema: EmergencyInstructionsInputSchema,
    outputSchema: EmergencyInstructionOutputSchema,
  },
  async ({ emergencyDescription, history, language }) => {
    // Prepare the knowledge base by serializing the data from `src/lib/data.ts`.
    // This creates a single string for the AI to read in the correct language.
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

    // Call the "magic prompt" with the prepared data.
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

/**
 * Public-facing function to trigger the AsistAI flow.
 * This is the entry point called by the server action.
 *
 * @param input The user's message, conversation history, and language.
 * @returns A promise that resolves to the AI's structured response.
 */
export async function getEmergencyInstructions(
  input: EmergencyInstructionsInput
): Promise<EmergencyInstructionOutput> {
  return emergencyInstructionsFlow(input);
}
