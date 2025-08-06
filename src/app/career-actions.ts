
'use server';

import { careerAdvisor, type CareerAdvisorInput } from '@/ai/flows/career-advisor';
import { z } from 'zod';

const advisorSchema = z.object({
  goal: z.string().min(10, { message: 'Please describe your goal in more detail (at least 10 characters).' }),
});

type AdvisorState = {
  data?: {
    advice: string;
    quote: string;
  } | null;
  error?: {
    goal?: string[];
  } | string | null;
}

export async function getCareerAdvice(prevState: AdvisorState, formData: FormData): Promise<AdvisorState> {
  const validatedFields = advisorSchema.safeParse({
    goal: formData.get('goal'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await careerAdvisor(validatedFields.data);
    return { data: result };
  } catch (error) {
    console.error('AI advisor error:', error);
    return { error: `We're sorry, but we couldn't generate advice at this time. Please try again later.` };
  }
}
