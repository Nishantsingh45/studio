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

const ProvideAIPoweredGuidanceInputSchema = z.object({
  problem: z
    .string()
    .describe('The user problem for which they are seeking guidance.'),
});
export type ProvideAIPoweredGuidanceInput = z.infer<
  typeof ProvideAIPoweredGuidanceInputSchema
>;

const ProvideAIPoweredGuidanceOutputSchema = z.object({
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
  Cite relevant verses directly within the text of your guidance (e.g., "...as Krishna tells Arjuna in verse 2.47..."). Do not list the verses separately.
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
    return output!;
  }
);
