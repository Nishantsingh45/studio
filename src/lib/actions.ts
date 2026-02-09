'use server';

import { provideAIPoweredGuidance, ProvideAIPoweredGuidanceOutput } from '@/ai/flows/provide-ai-powered-guidance';
import { z } from 'zod';

type GuidanceActionResult = {
  success: boolean;
  data?: ProvideAIPoweredGuidanceOutput;
  error?: string;
};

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
