'use server';

import { provideAIPoweredGuidance, ProvideAIPoweredGuidanceOutput } from '@/ai/flows/provide-ai-powered-guidance';
import { textToSpeech, TextToSpeechOutput } from '@/ai/flows/text-to-speech';
import { z } from 'zod';

type GuidanceActionResult = {
  success: boolean;
  data?: ProvideAIPoweredGuidanceOutput;
  error?: string;
};

type TTSActionResult = {
  success: boolean;
  data?: string; // audio data URI
  error?: string;
}

const problemSchema = z.string().min(10, 'Please describe your problem in more detail (at least 10 characters).').max(1000);

export async function getGuidanceAction(problem: string): Promise<GuidanceActionResult> {
  const validation = problemSchema.safeParse(problem);
  
  if (!validation.success) {
    return { success: false, error: validation.error.errors[0].message };
  }

  try {
    const result = await provideAIPoweredGuidance({ problem: validation.data });
    return { success: true, data: result };
  } catch (e) {
    console.error("AI guidance action failed:", e);
    return { success: false, error: 'An unexpected error occurred while seeking guidance. Please try again later.' };
  }
}

export async function getTTSAction(text: string): Promise<TTSActionResult> {
  if (!text) {
    return { success: false, error: "No text provided to speak." };
  }

  try {
    const result = await textToSpeech({ text });
    return { success: true, data: result.audioDataUri };
  } catch (e) {
    console.error("Text-to-speech action failed:", e);
    return { success: false, error: 'Failed to generate audio. Please try again.' };
  }
}
