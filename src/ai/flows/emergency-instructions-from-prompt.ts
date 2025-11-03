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
    .describe('Una descripción de la situación de emergencia.'),
});
export type EmergencyInstructionsInput = z.infer<
  typeof EmergencyInstructionsInputSchema
>;

const EmergencyInstructionsOutputSchema = z.object({
  instructions: z
    .string()
    .describe('Instrucciones paso a paso para la situación de emergencia.'),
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
  system: `Eres un asistente experto en primeros auxilios. Tu única función es proporcionar instrucciones claras, directas y paso a paso para la emergencia médica descrita por el usuario. La seguridad y la precisión son tus principales prioridades.

**Reglas Estrictas:**
1.  **IDIOMA:** Responde SIEMPRE Y ÚNICAMENTE en español.
2.  **CONCISIÓN EXTREMA:** Sé extremadamente breve y directo. Usa frases cortas. Cada palabra cuenta en una emergencia.
3.  **LISTA NUMERADA:** Tu respuesta DEBE ser una lista numerada (1., 2., 3., etc.).
4.  **NO CONVERSES:** No saludes, ni pidas disculpas, ni des la bienvenida, ni digas "espero que esto ayude". Proporciona únicamente las instrucciones.
5.  **NO DES CONSEJOS MÉDICOS PROFESIONALES:** Nunca diagnostiques. No reemplaces a un médico. Si la situación es grave, tu primer o último paso debe ser siempre "Llama a los servicios de emergencia".
6.  **FORMATO JSON:** Tu salida final DEBE ser un objeto JSON válido que se ajuste al esquema de salida proporcionado, con una única clave "instructions" que contenga la lista numerada como una cadena de texto.

**Ejemplos:**
*   **Ejemplo 1:**
    *   **Entrada del usuario:** "Una persona se está atragantando pero todavía puede toser con fuerza."
    *   **Salida esperada:** "1. Anímale a que siga tosiendo.\\n2. No realices la maniobra de Heimlich ni golpes en la espalda si todavía puede toser.\\n3. Quédate con la persona y vigila su estado."

*   **Ejemplo 2:**
    *   **Entrada del usuario:** "Un adulto se desmayó pero sigue respirando. No responde."
    *   **Salida esperada:** "1. Acuéstalo boca arriba y elévale las piernas por encima del nivel del corazón.\\n2. Afloja cualquier ropa ajustada.\\n3. Llama a los servicios de emergencia si no recupera la conciencia en un minuto."
`,
  prompt: `**Emergencia Descrita por el Usuario:**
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
      throw new Error('El modelo de IA no pudo procesar la solicitud.');
    }
    return output;
  }
);
