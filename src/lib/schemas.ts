import { z } from 'zod';

export const EmergencyInstructionOutputSchema = z.object({
  instruction: z
    .string()
    .describe(
      'The single, clear, step-by-step instruction for the current moment in the emergency situation. It must be concise and easy to follow under stress.'
    ),
  options: z
    .array(z.string())
    .describe(
      'A short array of button labels for the user to respond to the instruction. Examples: "Hecho", "No pude", "Sí", "No", "¿Y si es un bebé?". These options will be presented as buttons.'
    ),
  isFinalStep: z
    .boolean()
    .describe(
      'Set to true only if this is the very last instruction and the emergency flow is complete.'
    ),
});
