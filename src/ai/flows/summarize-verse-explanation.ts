'use server';

/**
 * @fileOverview Summarizes the explanation of a Geeta verse.
 *
 * - summarizeVerseExplanation - A function that summarizes the explanation of a verse.
 * - SummarizeVerseExplanationInput - The input type for the summarizeVerseExplanation function.
 * - SummarizeVerseExplanationOutput - The return type for the summarizeVerseExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeVerseExplanationInputSchema = z.object({
  explanation: z
    .string()
    .describe('The explanation of the Geeta verse to summarize.'),
});

export type SummarizeVerseExplanationInput = z.infer<
  typeof SummarizeVerseExplanationInputSchema
>;

const SummarizeVerseExplanationOutputSchema = z.object({
  summary: z.string().describe('The summary of the Geeta verse explanation.'),
});

export type SummarizeVerseExplanationOutput = z.infer<
  typeof SummarizeVerseExplanationOutputSchema
>;

export async function summarizeVerseExplanation(
  input: SummarizeVerseExplanationInput
): Promise<SummarizeVerseExplanationOutput> {
  return summarizeVerseExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeVerseExplanationPrompt',
  input: {schema: SummarizeVerseExplanationInputSchema},
  output: {schema: SummarizeVerseExplanationOutputSchema},
  prompt: `Summarize the following explanation of a Geeta verse in a concise manner:

  Explanation: {{{explanation}}}`,
});

const summarizeVerseExplanationFlow = ai.defineFlow(
  {
    name: 'summarizeVerseExplanationFlow',
    inputSchema: SummarizeVerseExplanationInputSchema,
    outputSchema: SummarizeVerseExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
