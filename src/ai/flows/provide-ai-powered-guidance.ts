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
  guidance: z.string().describe('The AI-powered guidance based on Geeta verses.'),
  relevantVerses: z
    .array(z.string())
    .describe('The relevant Geeta verses cited in the guidance.'),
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
  prompt: `You are a spiritual guide, providing guidance based on the Geeta verses.

  A user has come to you with the following problem:
  {{problem}}

  Provide guidance based on the Geeta verses, citing relevant verses.  Format the response with the guidance first, followed by a list of the cited verses.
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
