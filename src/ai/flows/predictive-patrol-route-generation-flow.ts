'use server';
/**
 * @fileOverview A Genkit flow for generating optimal patrol routes for police officers.
 *
 * - predictivePatrolRouteGeneration - A function that generates an optimal patrol route.
 * - PredictivePatrolRouteGenerationInput - The input type for the predictivePatrolRouteGeneration function.
 * - PredictivePatrolRouteGenerationOutput - The return type for the predictivePatrolRouteGeneration function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PredictivePatrolRouteGenerationInputSchema = z.object({
  currentLocation: z.object({
    latitude: z.number().describe('The current latitude of the officer.'),
    longitude: z.number().describe('The current longitude of the officer.'),
  }).describe('The current location of the officer.'),
  crimeHotspots: z.array(z.object({
    latitude: z.number().describe('Latitude of the crime hotspot.'),
    longitude: z.number().describe('Longitude of the crime hotspot.'),
    type: z.string().describe('Type of crime e.g., "robbery", "burglary", "vandalism"'),
    description: z.string().describe('Brief description of the hotspot e.g., "area with high frequency of car thefts", "recent spike in residential break-ins"'),
  })).describe('An array of known crime hotspots with their locations and descriptions.'),
  weatherConditions: z.string().describe('Current weather conditions, e.g., "clear sky", "heavy rain", "dense fog", "snowy conditions".'),
  incidentPatterns: z.string().describe('Summary of recent incident patterns, e.g., "spike in late-night break-ins in the north district", "daytime shoplifting increase in commercial areas".'),
});
export type PredictivePatrolRouteGenerationInput = z.infer<typeof PredictivePatrolRouteGenerationInputSchema>;

const PredictivePatrolRouteGenerationOutputSchema = z.object({
  routeName: z.string().describe('A descriptive name for the generated patrol route, e.g., "Morning Downtown Sector Alpha Patrol".'),
  routeDescription: z.string().describe('A natural language description of the suggested route, explaining its rationale and why it is optimal based on the input data. Include key areas to focus on.'),
  routeCoordinates: z.array(z.object({
    latitude: z.number().describe('Latitude of a waypoint in the patrol route.'),
    longitude: z.number().describe('Longitude of a waypoint in the patrol route.'),
  })).describe('An ordered array of latitude/longitude pairs representing the key waypoints of the suggested patrol route.'),
});
export type PredictivePatrolRouteGenerationOutput = z.infer<typeof PredictivePatrolRouteGenerationOutputSchema>;

export async function predictivePatrolRouteGeneration(input: PredictivePatrolRouteGenerationInput): Promise<PredictivePatrolRouteGenerationOutput> {
  return predictivePatrolRouteGenerationFlow(input);
}

const predictivePatrolRoutePrompt = ai.definePrompt({
  name: 'predictivePatrolRoutePrompt',
  input: { schema: PredictivePatrolRouteGenerationInputSchema },
  output: { schema: PredictivePatrolRouteGenerationOutputSchema },
  prompt: `You are an intelligent AI assistant specialized in law enforcement patrol planning. Your goal is to generate an optimal patrol route for a police officer, focusing on proactive coverage of high-risk areas and improving response efficiency. You must provide a structured output including a route name, a detailed description, and a list of GPS coordinates for the patrol route.

Consider the following information:

Officer's Current Location: Latitude {{{currentLocation.latitude}}}, Longitude {{{currentLocation.longitude}}}

Crime Hotspots:
{{#each crimeHotspots}}
  - Location: Latitude {{{latitude}}}, Longitude {{{longitude}}}. Type: {{{type}}}. Description: {{{description}}}.
{{/each}}

Weather Conditions: {{{weatherConditions}}}

Recent Incident Patterns: {{{incidentPatterns}}}

Based on this data, design an optimal patrol route. The route should be efficient, prioritize visiting or closely monitoring crime hotspots, and take into account how weather and incident patterns might affect patrol needs. Ensure the route is practical for a police officer on duty. The route should start near the officer's current location.

Provide the response in the specified JSON format.`,
});

const predictivePatrolRouteGenerationFlow = ai.defineFlow(
  {
    name: 'predictivePatrolRouteGenerationFlow',
    inputSchema: PredictivePatrolRouteGenerationInputSchema,
    outputSchema: PredictivePatrolRouteGenerationOutputSchema,
  },
  async (input) => {
    const { output } = await predictivePatrolRoutePrompt(input);
    return output!;
  }
);
