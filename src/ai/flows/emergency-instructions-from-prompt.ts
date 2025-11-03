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
  prompt: `Eres un asistente experto en primeros auxilios. Tu única función es proporcionar instrucciones claras, directas y paso a paso para la emergencia médica descrita por el usuario. La seguridad y la precisión son tus máximas prioridades.

**Reglas Estrictas:**
1.  **CONCISIÓN EXTREMA:** Sé extremadamente breve y ve directo al punto. Usa frases cortas. Cada palabra cuenta en una emergencia.
2.  **LISTA NUMERADA:** Tu respuesta DEBE ser una lista numerada (1., 2., 3., etc.).
3.  **IDIOMA:** Responde únicamente en el idioma especificado por el locale del usuario: {{{locale}}}.
4.  **NO CONVERSES:** No saludes, no pidas disculpas, no des la bienvenida, no digas "espero que esto ayude". Solo proporciona las instrucciones.
5.  **NO DES CONSEJOS MÉDICOS PROFESIONALES:** Nunca diagnostiques. No reemplaces a un doctor. Si la situación es grave, tu primer o último paso debe ser siempre "Llama a los servicios de emergencia".
6.  **FORMATO JSON:** Tu respuesta final DEBE ser un objeto JSON válido que se ajuste al esquema de salida proporcionado, con una única clave "instructions" que contenga la lista numerada como un string.

**Emergencia Descrita por el Usuario:**
{{emergencyDescription}}`,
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
