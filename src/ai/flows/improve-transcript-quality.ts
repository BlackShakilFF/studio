
'use server';

/**
 * @fileOverview Flow for refining transcript quality using the Gemini API.
 *
 * - improveTranscriptQuality - A function that refines the transcript provided by the user.
 * - ImproveTranscriptQualityInput - The input type for the improveTranscriptQuality function.
 * - ImproveTranscriptQualityOutput - The return type for the improveTranscriptQuality function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveTranscriptQualityInputSchema = z.object({
  transcript: z
    .string()
    .describe('The transcript text to be refined.'),
  additionalInstructions: z
    .string()
    .optional()
    .describe('Any additional instructions for refining the transcript.'),
});
export type ImproveTranscriptQualityInput = z.infer<
  typeof ImproveTranscriptQualityInputSchema
>;

const ImproveTranscriptQualityOutputSchema = z.object({
  refinedTranscript: z.string().describe('The refined transcript text.'),
});
export type ImproveTranscriptQualityOutput = z.infer<
  typeof ImproveTranscriptQualityOutputSchema
>;

export async function improveTranscriptQuality(
  input: ImproveTranscriptQualityInput
): Promise<ImproveTranscriptQualityOutput> {
  return improveTranscriptQualityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'improveTranscriptQualityPrompt',
  input: {schema: ImproveTranscriptQualityInputSchema},
  output: {schema: ImproveTranscriptQualityOutputSchema},
  prompt: `You are an expert transcription editor. Please refine the following transcript to improve its accuracy and clarity.\n\nTranscript:\n{{{transcript}}}\n\nAdditional Instructions: {{additionalInstructions}}\n\nRefined Transcript:`,
});

const improveTranscriptQualityFlow = ai.defineFlow(
  {
    name: 'improveTranscriptQualityFlow',
    inputSchema: ImproveTranscriptQualityInputSchema,
    outputSchema: ImproveTranscriptQualityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
