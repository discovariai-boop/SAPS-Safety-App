'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating an automated shift summary report for police officers.
 *
 * - automatedShiftSummaryReport - An asynchronous function to trigger the shift summary generation.
 * - AutomatedShiftSummaryReportInput - The input type for the automatedShiftSummaryReport function.
 * - AutomatedShiftSummaryReportOutput - The return type for the automatedShiftSummaryReport function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const IncidentEventSchema = z.object({
  incidentId: z.string().describe('Unique identifier for the incident.'),
  type: z.string().describe('Type of incident, e.g., "SOS call", "Traffic stop", "Domestic dispute".'),
  startTime: z.string().datetime().describe('Start time of the incident in ISO format.'),
  endTime: z.string().datetime().optional().describe('End time of the incident in ISO format.'),
  location: z.string().describe('General location of the incident.'),
  status: z.string().describe('Final status of the incident, e.g., "Resolved", "Dispersed", "Handed over".'),
  responseDurationSeconds: z.number().optional().describe('Time taken to respond to the incident in seconds.'),
  description: z.string().optional().describe('Brief description of the incident details.'),
  citizenVideoAvailable: z.boolean().optional().describe('Whether a citizen video was associated with this incident.'),
});

const AutomatedShiftSummaryReportInputSchema = z.object({
  officerId: z.string().describe("The ID of the officer."),
  officerName: z.string().describe("The name of the officer."),
  shiftStartTime: z.string().datetime().describe("The start time of the shift in ISO format."),
  shiftEndTime: z.string().datetime().describe("The end time of the shift in ISO format."),
  incidents: z.array(IncidentEventSchema).describe("A list of incidents the officer responded to during the shift."),
  voiceCommandsUsed: z.array(z.string()).describe("A list of unique voice commands used during the shift, e.g., 'Request Backup', 'Call Ambulance'."),
  safetyAlertsTriggered: z.array(z.string()).describe("A list of safety alerts triggered during the shift, e.g., 'Officer Down Alert'."),
  powPointsEarned: z.number().describe("Total Proof-of-Work points earned during the shift."),
});
export type AutomatedShiftSummaryReportInput = z.infer<typeof AutomatedShiftSummaryReportInputSchema>;

const AutomatedShiftSummaryReportOutputSchema = z.object({
  officerName: z.string().describe("The name of the officer for whom the report is generated."),
  shiftPeriod: z.string().describe("The period covered by the shift report (e.g., '2023-10-26 08:00 - 16:00')."),
  overallSummary: z.string().describe("A concise narrative summary of the officer's shift, highlighting key activities and overall performance."),
  keyMetrics: z.object({
    incidentsResponded: z.number().describe("Total number of incidents the officer responded to."),
    averageResponseTimeMinutes: z.number().describe("Average response time to incidents in minutes. If no incidents, use 0."),
    totalProofOfWorkPoints: z.number().describe("Total Proof-of-Work points earned."),
  }).describe("Key quantitative metrics for the shift."),
  significantIncidents: z.array(z.object({
    incidentId: z.string().describe("Identifier of the incident."),
    type: z.string().describe("Type of incident."),
    summary: z.string().describe("A brief summary of the incident and the officer's involvement."),
  })).describe("A list of significant incidents and how they were handled."),
  achievements: z.array(z.string()).describe("List of notable achievements or positive outcomes during the shift."),
  areasForDevelopment: z.array(z.string()).describe("Suggestions for areas where the officer could improve or focus on."),
  voiceCommandSummary: z.string().describe("Summary of voice commands used and their impact."),
  safetyAlertSummary: z.string().describe("Summary of any safety alerts triggered during the shift."),
  overallRating: z.string().describe("An overall qualitative rating for the shift (e.g., 'Excellent', 'Good', 'Satisfactory', 'Needs Improvement')."),
});
export type AutomatedShiftSummaryReportOutput = z.infer<typeof AutomatedShiftSummaryReportOutputSchema>;

const prompt = ai.definePrompt({
  name: 'automatedShiftSummaryReportPrompt',
  input: { schema: AutomatedShiftSummaryReportInputSchema },
  output: { schema: AutomatedShiftSummaryReportOutputSchema },
  prompt: `You are an AI assistant specialized in generating concise and objective shift reports for police officers.\nYour task is to analyze the provided shift data for Officer {{{officerName}}} and generate a comprehensive summary in JSON format.\n\nFocus on the following aspects:\n1.  **Overall Summary**: A brief, narrative overview of the shift.\n2.  **Key Metrics**: Quantifiable performance indicators. Calculate 'incidentsResponded' as the total count of incidents provided. Calculate 'averageResponseTimeMinutes' by summing all 'responseDurationSeconds' from incidents and dividing by the number of incidents, then converting to minutes. If there are no incidents, 'averageResponseTimeMinutes' should be 0.\n3.  **Significant Incidents**: Highlight specific incidents, their type, and how they were resolved. For each incident, provide a brief summary of the officer's involvement.\n4.  **Achievements**: Identify instances of exemplary performance or positive outcomes.\n5.  **Areas for Development**: Suggest constructive areas for improvement, if any, based on the provided data (e.g., handling specific incident types, response times). If no areas are evident, return an empty array.\n6.  **Voice Command Usage**: Summarize the use and impact of voice commands.\n7.  **Safety Alerts**: Summarize any safety alerts triggered. If none, state that.\n8.  **Overall Rating**: Provide a qualitative rating for the shift (e.g., 'Excellent', 'Good', 'Satisfactory', 'Needs Improvement') based on all data.\n\nHere is the raw shift data:\n\nOfficer ID: {{{officerId}}}\nOfficer Name: {{{officerName}}}\nShift Start Time: {{{shiftStartTime}}}\nShift End Time: {{{shiftEndTime}}}\nTotal Proof-of-Work Points Earned: {{{powPointsEarned}}}\n\nIncidents during shift:\n{{#if incidents}}\n  {{#each incidents}}\n    - Incident ID: {{incidentId}}\n      Type: {{type}}\n      Start Time: {{startTime}}\n      {{#if endTime}}End Time: {{endTime}}{{/if}}\n      Location: {{location}}\n      Status: {{status}}\n      {{#if responseDurationSeconds}}Response Duration: {{responseDurationSeconds}} seconds{{/if}}\n      {{#if description}}Description: {{description}}{{/if}}\n      {{#if citizenVideoAvailable}}Citizen Video: Yes{{else}}Citizen Video: No{{/if}}\n  {{/each}}\n{{else}}\n  No incidents reported.\n{{/if}}\n\nVoice Commands Used:\n{{#if voiceCommandsUsed}}\n  {{#each voiceCommandsUsed}}\n    - {{this}}\n  {{/each}}\n{{else}}\n  No voice commands used.\n{{/if}}\n\nSafety Alerts Triggered:\n{{#if safetyAlertsTriggered}}\n  {{#each safetyAlertsTriggered}}\n    - {{this}}\n  {{/each}}\n{{else}}\n  No safety alerts triggered.\n{{/if}}\n\nPlease format the output strictly as a JSON object, following the AutomatedShiftSummaryReportOutputSchema.\n`
});

const automatedShiftSummaryReportFlow = ai.defineFlow(
  {
    name: 'automatedShiftSummaryReportFlow',
    inputSchema: AutomatedShiftSummaryReportInputSchema,
    outputSchema: AutomatedShiftSummaryReportOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

export async function automatedShiftSummaryReport(input: AutomatedShiftSummaryReportInput): Promise<AutomatedShiftSummaryReportOutput> {
  return automatedShiftSummaryReportFlow(input);
}
