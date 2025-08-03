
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
      "An audio file to be transcribed, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'"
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

const transcribeAudioFlow = ai.defineFlow(
  {
    name: 'transcribeAudioFlow',
    inputSchema: TranscribeAudioInputSchema,
    outputSchema: TranscribeAudioOutputSchema,
  },
  async input => {
    let prompt = `You are an expert transcriptionist. Transcribe the following audio file.`;

    const fileLang = input.fileLanguage && input.fileLanguage !== 'Auto-detect' ? input.fileLanguage : null;
    const transcriptLang = input.transcriptLanguage && input.transcriptLanguage !== 'Auto-detect' ? input.transcriptLanguage : null;

    if (fileLang) {
      prompt += ` The audio is in ${fileLang}.`;
    }
    if (transcriptLang) {
      prompt += ` The transcript should be in ${transcriptLang}.`;
    }
    
    const {output} = await ai.generate({
        model: googleAI.model('gemini-pro'),
        prompt: [
            {text: prompt},
            {media: {url: input.audioDataUri}}
        ],
        output: {
            schema: TranscribeAudioOutputSchema
        }
    });
    return output!;
  }
);
