'use server';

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
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=hospital&ll=${latitude},${longitude}`;
    return mapsUrl;
  }
);

export async function findNearbyHospitals(input: {
  latitude: number;
  longitude: number;
}): Promise<string> {
  return findNearbyHospitalsTool.run(input);
}
