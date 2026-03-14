'use server';
/**
 * @fileOverview This file defines a Genkit flow for analyzing citizen SOS incidents.
 * It provides an AI-generated severity score based on video, audio (transcript), and text input.
 *
 * - incidentSeverityAnalysis - A function that handles the incident severity analysis process.
 * - IncidentSeverityAnalysisInput - The input type for the incidentSeverityAnalysis function.
 * - IncidentSeverityAnalysisOutput - The return type for the incidentSeverityAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

const IncidentSeverityAnalysisInputSchema = z.object({
  videoKeyframeDataUri: z
    .string()
    .describe(
      "A keyframe image from the incident video, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  audioTranscript: z
    .string()
    .optional()
    .describe("Transcript of the citizen's voice note, if available."),
  citizenDescription: z
    .string()
    .optional()
    .describe("Additional text description provided by the citizen, if available."),
});
export type IncidentSeverityAnalysisInput = z.infer<typeof IncidentSeverityAnalysisInputSchema>;

const IncidentSeverityAnalysisOutputSchema = z.object({
  severityScore: z
    .number()
    .min(1)
    .max(5)
    .describe(
      'A severity score for the incident, ranging from 1 (low urgency) to 5 (extreme urgency).'
    ),
  explanation: z
    .string()
    .describe('A brief explanation for the assigned severity score.'),
});
export type IncidentSeverityAnalysisOutput = z.infer<typeof IncidentSeverityAnalysisOutputSchema>;

export async function incidentSeverityAnalysis(
  input: IncidentSeverityAnalysisInput
): Promise<IncidentSeverityAnalysisOutput> {
  return incidentSeverityAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'incidentSeverityAnalysisPrompt',
  input: {schema: IncidentSeverityAnalysisInputSchema},
  output: {schema: IncidentSeverityAnalysisOutputSchema},
  model: googleAI.model('gemini-2.5-flash-image'), // Use a multimodal model for image and text input
  prompt: `You are an expert incident analyst for the police department. Your task is to evaluate the urgency of an incident based on the provided visual, audio (transcript), and text information. Assign a severity score from 1 (low urgency) to 5 (extreme urgency) and provide a concise explanation.

---
Incident Details:

{{#if videoKeyframeDataUri}}
Visual Evidence: {{media url=videoKeyframeDataUri}}
{{/if}}

{{#if audioTranscript}}
Audio Transcript: {{{audioTranscript}}}
{{/if}}

{{#if citizenDescription}}
Citizen's Description: {{{citizenDescription}}}
{{/if}}

---
Analyze the provided information and determine the appropriate severity score and explanation.
`,
});

const incidentSeverityAnalysisFlow = ai.defineFlow(
  {
    name: 'incidentSeverityAnalysisFlow',
    inputSchema: IncidentSeverityAnalysisInputSchema,
    outputSchema: IncidentSeverityAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('AI model did not return a valid output for severity analysis.');
    }
    return output;
  }
);
