'use server';

/**
 * @fileOverview A Genkit tool to find nearby hospitals using Google Maps.
 *
 * - findNearbyHospitals - A function that takes latitude and longitude and returns a Google Maps search URL.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const NearbyHospitalsInputSchema = z.object({
  latitude: z.number().describe('The latitude of the user.'),
  longitude: z.number().describe('The longitude of the user.'),
});

const NearbyHospitalsOutputSchema = z
  .string()
  .describe('A Google Maps URL to search for nearby hospitals.');

const findNearbyHospitalsTool = ai.defineTool(
  {
    name: 'findNearbyHospitals',
    description: 'Generates a Google Maps URL to find nearby hospitals.',
    inputSchema: NearbyHospitalsInputSchema,
    outputSchema: NearbyHospitalsOutputSchema,
  },
  async ({ latitude, longitude }) => {
    // This URL searches for "hospital" near the provided lat/lng.
    // The `ll` parameter provides the location context for the search.
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=hospital&ll=${latitude},${longitude}`;
    return mapsUrl;
  }
);

export async function findNearbyHospitals(input: {
  latitude: number;
  longitude: number;
}): Promise<string> {
  // In a real scenario, you might have more complex logic here,
  // but for this architecture, we directly call the tool's logic.
  // The tool definition is useful for letting other AI flows call this function.
  return findNearbyHospitalsTool.run(input);
}
