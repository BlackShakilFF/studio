
'use server';

/**
 * @fileOverview A flow for transcribing audio files.
 *
 * - transcribeAudio - A function that handles the audio transcription process.
 * - TranscribeAudioInput - The input type for the transcribeAudio function.
 * - TranscribeAudioOutput - The return type for the transcribeAudio function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'genkit';

const TranscribeAudioInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "An audio file to be transcribed, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
    fileLanguage: z.string().optional().describe('The language of the audio file.'),
    transcriptLanguage: z.string().optional().describe('The desired language for the transcript.'),
});
export type TranscribeAudioInput = z.infer<typeof TranscribeAudioInputSchema>;

const TranscribeAudioOutputSchema = z.object({
  transcript: z.string().describe('The transcribed text from the audio.'),
});
export type TranscribeAudioOutput = z.infer<typeof TranscribeAudioOutputSchema>;

export async function transcribeAudio(
  input: TranscribeAudioInput
): Promise<TranscribeAudioOutput> {
  return transcribeAudioFlow(input);
}

const transcribeAudioPrompt = ai.definePrompt({
    name: 'transcribeAudioPrompt',
    input: {schema: TranscribeAudioInputSchema},
    output: {schema: TranscribeAudioOutputSchema},
    prompt: `
        You are an expert transcriptionist. Transcribe the following audio file.
        {{#if fileLanguage}}The audio is in {{fileLanguage}}.{{/if}}
        {{#if transcriptLanguage}}The transcript should be in {{transcriptLanguage}}.{{/if}}

        Audio file: {{media url=audioDataUri}}
    `,
});

const transcribeAudioFlow = ai.defineFlow(
  {
    name: 'transcribeAudioFlow',
    inputSchema: TranscribeAudioInputSchema,
    outputSchema: TranscribeAudioOutputSchema,
  },
  async input => {
    // For this to work, you need a model that supports audio transcription, like gemini-pro
    
    const promptParams = {...input};
    if (promptParams.fileLanguage === 'Auto-detect') {
      promptParams.fileLanguage = undefined;
    }
    if (promptParams.transcriptLanguage === 'Auto-detect') {
      promptParams.transcriptLanguage = undefined;
    }

    const {output} = await ai.generate({
        model: googleAI.model('gemini-pro'),
        prompt: await transcribeAudioPrompt.render(promptParams),
        output: {
            schema: TranscribeAudioOutputSchema
        }
    });
    return output!;
  }
);
