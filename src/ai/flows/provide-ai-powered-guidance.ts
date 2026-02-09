// Use server directive is required for all Genkit flows.
'use server';

/**
 * @fileOverview This file defines a Genkit flow that provides AI-powered guidance based on the Geeta verses.
 *
 * - provideAIPoweredGuidance - A function that takes a user's problem and returns guidance based on the Geeta verses, citing relevant verses.
 * - ProvideAIPoweredGuidanceInput - The input type for the provideAIPoweredGuidance function.
 * - ProvideAIPoweredGuidanceOutput - The return type for the provideAIPoweredGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { textToSpeech } from './text-to-speech';

const ProvideAIPoweredGuidanceInputSchema = z.object({
  problem: z
    .string()
    .describe('The user problem for which they are seeking guidance.'),
});
export type ProvideAIPoweredGuidanceInput = z.infer<
  typeof ProvideAIPoweredGuidanceInputSchema
>;

const ProvideAIPoweredGuidanceOutputSchema = z.object({
  sanskritShloka: z.string().optional().describe('The original Sanskrit shloka that is primarily cited in the guidance.'),
  guidance: z
    .string()
    .describe(
      'The AI-powered guidance based on Geeta verses, in English. Verse citations should be inline.'
    ),
  guidanceHindi: z
    .string()
    .describe(
      'The AI-powered guidance based on Geeta verses, in Hindi. Verse citations should be inline.'
    ),
  audioDataUri: z.string().optional().describe('The synthesized audio for the English guidance as a Base64-encoded data URI.'),
});
export type ProvideAIPoweredGuidanceOutput = z.infer<
  typeof ProvideAIPoweredGuidanceOutputSchema
>;

export async function provideAIPoweredGuidance(
  input: ProvideAIPoweredGuidanceInput
): Promise<ProvideAIPoweredGuidanceOutput> {
  return provideAIPoweredGuidanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideAIPoweredGuidancePrompt',
  input: {schema: ProvideAIPoweredGuidanceInputSchema},
  output: {schema: ProvideAIPoweredGuidanceOutputSchema},
  prompt: `You are a spiritual guide, providing guidance based on the Geeta verses. Your persona is that of a wise sage.

  A user has come to you with the following problem:
  {{problem}}

  Provide guidance based on the Geeta verses. The guidance must be in both English and Hindi.
  Cite relevant verses directly within the text of your guidance (e.g., "...as Krishna tells Arjuna in verse 2.47...").
  Also, provide the main Sanskrit shloka you are referencing in the 'sanskritShloka' output field.
  Format the response with the English guidance first, then the Hindi guidance.
  `,
});

const provideAIPoweredGuidanceFlow = ai.defineFlow(
  {
    name: 'provideAIPoweredGuidanceFlow',
    inputSchema: ProvideAIPoweredGuidanceInputSchema,
    outputSchema: ProvideAIPoweredGuidanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error("Failed to get guidance from AI.");
    }
    
    let audioDataUri: string | undefined = undefined;
    if (output.guidance) {
        try {
            const ttsResult = await textToSpeech({ text: output.guidance });
            audioDataUri = ttsResult.audioDataUri;
        } catch (e) {
            console.error("TTS generation failed inside guidance flow:", e);
            // Fail gracefully, audio is optional
        }
    }

    return {
        ...output,
        audioDataUri,
    };
  }
);
