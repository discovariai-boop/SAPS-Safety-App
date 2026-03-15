'use server';
/**
 * @fileOverview Emotional Intelligence Scanner Flow.
 * Analyzes micro-expressions and tone to assess suspect agitation and deception risk.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const EmotionalIntelligenceInputSchema = z.object({
  audioSnippet: z.string().optional().describe("Recent audio transcription from the scene."),
  visualCues: z.string().optional().describe("AI-processed micro-expression data from bodycam."),
});
export type EmotionalIntelligenceInput = z.infer<typeof EmotionalIntelligenceInputSchema>;

const EmotionalIntelligenceOutputSchema = z.object({
  agitationLevel: z.number().min(0).max(100).describe("Percentage of suspect agitation."),
  deceptionLikelihood: z.number().min(0).max(100).describe("Likelihood of deceptive behavior."),
  dominantEmotion: z.string().describe("The primary emotion detected (e.g., Fear, Anger, Contempt)."),
  tacticalAdvice: z.string().describe("Immediate advice for the officer on how to handle the emotional state."),
});
export type EmotionalIntelligenceOutput = z.infer<typeof EmotionalIntelligenceOutputSchema>;

export async function scanEmotionalIntelligence(input: EmotionalIntelligenceInput): Promise<EmotionalIntelligenceOutput> {
  const { output } = await ai.generate({
    model: 'googleai/gemini-2.5-flash',
    output: { schema: EmotionalIntelligenceOutputSchema },
    prompt: `You are the LPISTH EQ Scanner. Analyze the following scene data:
    
    Audio Transcript: "{{{audioSnippet}}}"
    Visual AI Cues: "{{{visualCues}}}"
    
    Provide a detailed emotional assessment and tactical advice for a SAPS officer to maintain de-escalation.`,
  });
  return output!;
}
