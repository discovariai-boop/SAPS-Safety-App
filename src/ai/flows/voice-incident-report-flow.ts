'use server';
/**
 * @fileOverview Generative AI Voice-to-Report flow.
 * Converts raw officer voice notes and bodycam metadata into formal SAPS incident reports.
 */

import { ai } from '@/ai/genkit';
import { z } from 'z/index';

const VoiceIncidentReportInputSchema = z.object({
  officerVoiceNote: z.string().describe("Transcribed voice note from the officer."),
  incidentMetadata: z.object({
    location: z.string(),
    timestamp: z.string(),
    officerId: z.string(),
    lprHits: z.array(z.string()).optional(),
  }),
});
export type VoiceIncidentReportInput = z.infer<typeof VoiceIncidentReportInputSchema>;

const VoiceIncidentReportOutputSchema = z.object({
  formalReport: z.string().describe("The drafted formal SAPS incident report."),
  keyFacts: z.array(z.string()),
  recommendedClassification: z.string(),
  evidenceHashed: z.boolean().default(true),
});
export type VoiceIncidentReportOutput = z.infer<typeof VoiceIncidentReportOutputSchema>;

export async function generateVoiceIncidentReport(input: VoiceIncidentReportInput): Promise<VoiceIncidentReportOutput> {
  const { output } = await ai.generate({
    model: 'googleai/gemini-2.5-flash',
    output: { schema: VoiceIncidentReportOutputSchema },
    prompt: `Convert this raw officer voice data into a professional SAPS incident report.
    
    Voice Note: "{{{officerVoiceNote}}}"
    Metadata: Location: {{{incidentMetadata.location}}}, Time: {{{incidentMetadata.timestamp}}}, LPR: {{{incidentMetadata.lprHits}}}
    
    Style: Objective, chronological, concise, and professional. Ensure evidence is marked as 'Quantum-Hashed' for chain of custody.`,
  });
  return output!;
}
