'use server';
/**
 * @fileOverview A futuristic AI Tactical Copilot flow for real-time officer support.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TacticalCopilotInputSchema = z.object({
  officerVitals: z.object({
    heartRate: z.number(),
    stressLevel: z.number(),
  }),
  environmentData: z.object({
    location: z.string(),
    incidentType: z.string(),
    threatLevel: z.number(),
    suspectCount: z.number(),
  }),
  citizenAudioSnippet: z.string().optional().describe("Recent audio transcription from the scene."),
});
export type TacticalCopilotInput = z.infer<typeof TacticalCopilotInputSchema>;

const TacticalCopilotOutputSchema = z.object({
  advice: z.string().describe("Immediate tactical advice for the officer."),
  threatAssessment: z.string().describe("AI's assessment of the current threat landscape."),
  recommendedAction: z.enum(['STAY_BACK', 'ENGAGE_VERBALLY', 'REQUEST_BACKUP', 'DE_ESCALATE', 'SECURE_PERIMETER']),
  emotionalIntelligence: z.object({
    suspectAgitation: z.number().min(0).max(100),
    deceptiveLikelihood: z.number().min(0).max(100),
    dominantEmotion: z.string(),
  }),
});
export type TacticalCopilotOutput = z.infer<typeof TacticalCopilotOutputSchema>;

const prompt = ai.definePrompt({
  name: 'tacticalCopilotPrompt',
  input: { schema: TacticalCopilotInputSchema },
  output: { schema: TacticalCopilotOutputSchema },
  prompt: `You are the LPISTH AI Tactical Copilot, a futuristic advisor for SAPS officers in Limpopo.
Analyze the following real-time data and provide concise, lifesaving tactical guidance.

Officer Vitals: HR: {{{officerVitals.heartRate}}} bpm, Stress: {{{officerVitals.stressLevel}}}/100.
Environment: Location: {{{environmentData.location}}}, Type: {{{environmentData.incidentType}}}, Threat: {{{environmentData.threatLevel}}}/100.
Suspects: {{{environmentData.suspectCount}}}.

{{#if citizenAudioSnippet}}
Scene Audio: "{{{citizenAudioSnippet}}}"
{{/if}}

Focus on:
1. Officer safety (vital-based warnings).
2. De-escalation tactics.
3. Emotional intelligence analysis of the suspects based on the audio and environmental context.
4. Clear, actionable recommendations.`,
});

export async function tacticalCopilotAdvice(input: TacticalCopilotInput): Promise<TacticalCopilotOutput> {
  const { output } = await prompt(input);
  return output!;
}
