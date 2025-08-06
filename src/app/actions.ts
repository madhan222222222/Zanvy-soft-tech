
'use server';

import { courseRecommendation, type CourseRecommendationInput } from '@/ai/flows/course-recommendation';
import { z } from 'zod';

const recommendationSchema = z.object({
  interests: z.string().min(10, { message: 'Please describe your interests and goals in more detail (at least 10 characters).' }),
});

type RecommendationState = {
  data?: {
    recommendations: string;
  } | null;
  error?: {
    interests?: string[];
  } | string | null;
}

export async function getCourseRecommendation(prevState: RecommendationState, formData: FormData): Promise<RecommendationState> {
  const validatedFields = recommendationSchema.safeParse({
    interests: formData.get('interests'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const input: CourseRecommendationInput = {
      interests: validatedFields.data.interests,
    };
    const result = await courseRecommendation(input);
    return { data: { recommendations: result.recommendations } };
  } catch (error) {
    console.error('AI recommendation error:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred.';
    return { error: `We're sorry, but we couldn't generate recommendations at this time. Please try again later.` };
  }
}
