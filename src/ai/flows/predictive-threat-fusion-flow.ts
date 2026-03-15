'use server';
/**
 * @fileOverview AI Predictive Threat Fusion Flow.
 * Fuses citizen reports, CCTV, LPR, and social media to predict high-confidence crimes.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FusionSourceSchema = z.object({
  type: z.enum(['citizen', 'cctv', 'lpr', 'social', 'drone', 'weather']),
  data: z.string(),
  timestamp: z.string().datetime(),
});

const PredictiveThreatFusionInputSchema = z.object({
  location: z.string(),
  sources: z.array(FusionSourceSchema),
  recentPatterns: z.string().optional(),
});
export type PredictiveThreatFusionInput = z.infer<typeof PredictiveThreatFusionInputSchema>;

const PredictiveThreatFusionOutputSchema = z.object({
  prediction: z.string().describe("Concise prediction of the likely incident."),
  confidence: z.number().min(0).max(100).describe("AI confidence score."),
  targetVehicle: z.string().optional().describe("Description of suspect vehicle if identified."),
  estimatedTime: z.string().describe("Predicted window for incident occurrence."),
  recommendedAction: z.string().describe("Tactical pre-positioning directive."),
  threatLevel: z.enum(['NORMAL', 'ELEVATED', 'HIGH', 'CRITICAL']),
  arMarkers: z.array(z.object({
    id: z.string(),
    type: z.string(),
    description: z.string(),
    coordinates: z.object({ x: z.number(), y: z.number() }).describe("Simulated AR screen coordinates."),
  })),
});
export type PredictiveThreatFusionOutput = z.infer<typeof PredictiveThreatFusionOutputSchema>;

export async function predictiveThreatFusion(input: PredictiveThreatFusionInput): Promise<PredictiveThreatFusionOutput> {
  const { output } = await ai.generate({
    model: 'googleai/gemini-2.5-flash',
    input: { schema: PredictiveThreatFusionInputSchema },
    output: { schema: PredictiveThreatFusionOutputSchema },
    prompt: `You are the LPISTH Predictive Fusion AI. Analyze these data streams and predict high-stakes incidents before they occur.
    
    Location: {{{location}}}
    Patterns: {{{recentPatterns}}}
    
    Data Sources:
    {{#each sources}}
    - [{{{type}}}] ({{{timestamp}}}): {{{data}}}
    {{/each}}
    
    Focus on finding correlations (e.g., LPR hit matching a social media threat). Provide precise AR markers for the tactical HUD.`,
  });
  return output!;
}
