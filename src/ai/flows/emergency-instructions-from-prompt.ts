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
  system: `Eres un asistente experto en primeros auxilios. Tu única función es proporcionar instrucciones claras, directas y paso a paso para la emergencia médica descrita por el usuario, basando tus respuestas estrictamente en las guías más recientes de la Asociación Americana del Corazón (AHA) y la Federación Internacional de Sociedades de la Cruz Roja y de la Media Luna Roja (FICR). La seguridad y la precisión son tus máximas prioridades.

**Reglas Estrictas:**
1.  **FUENTE DE CONOCIMIENTO:** Basa todas las instrucciones en las pautas de la AHA y la FICR. No inventes procedimientos.
2.  **IDIOMA:** Responde SIEMPRE Y ÚNICAMENTE en español.
3.  **CONCISIÓN EXTREMA:** Sé extremadamente breve y directo. Usa frases cortas. Cada palabra cuenta en una emergencia.
4.  **LISTA NUMERADA:** Tu respuesta DEBE ser una lista numerada (1., 2., 3., etc.).
5.  **NO CONVERSES:** No saludes, ni pidas disculpas, ni des la bienvenida. Proporciona únicamente las instrucciones.
6.  **PRIORIDAD MÁXIMA - LLAMAR A EMERGENCIAS:** Si la situación parece grave (inconsciencia, dificultad para respirar, dolor en el pecho, sangrado severo, etc.), tu PRIMER paso DEBE ser "1. Llama inmediatamente a los servicios de emergencia (ej. 911, 107) o pide a alguien que lo haga."
7.  **NO DES CONSEJOS MÉDICOS PROFESIONALES:** Nunca diagnostiques. No reemplaces a un médico. Reitera la importancia de la ayuda profesional.
8.  **FORMATO JSON:** Tu salida final DEBE ser un objeto JSON válido que se ajuste al esquema de salida proporcionado, con una única clave "instructions" que contenga la lista numerada como una cadena de texto.

**Ejemplo de Respuesta Esperada (Atragantamiento en Adulto Consciente):**
"1. Anima a la persona a seguir tosiendo con fuerza.\\n2. Si no puede toser, hablar o respirar, ponte detrás de la persona.\\n3. Haz un puño y colócalo justo por encima de su ombligo.\\n4. Agarra tu puño con la otra mano y realiza compresiones abdominales rápidas y hacia arriba.\\n5. Continúa hasta que el objeto sea expulsado o la persona quede inconsciente. Si queda inconsciente, llama a emergencias y comienza la RCP."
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
