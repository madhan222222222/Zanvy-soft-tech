'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing personalized course recommendations based on user interests and career goals.
 *
 * @exports courseRecommendation - An async function that takes user input and returns personalized course recommendations.
 * @exports CourseRecommendationInput - The input type for the courseRecommendation function.
 * @exports CourseRecommendationOutput - The output type for the courseRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CourseRecommendationInputSchema = z.object({
  interests: z
    .string()
    .describe('The users interests related to IT and career goals.'),
});
export type CourseRecommendationInput = z.infer<typeof CourseRecommendationInputSchema>;

const CourseRecommendationOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('A list of courses recommended for the user, tailored to their interests and career goals.'),
});
export type CourseRecommendationOutput = z.infer<typeof CourseRecommendationOutputSchema>;

export async function courseRecommendation(input: CourseRecommendationInput): Promise<CourseRecommendationOutput> {
  return courseRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'courseRecommendationPrompt',
  input: {schema: CourseRecommendationInputSchema},
  output: {schema: CourseRecommendationOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized course recommendations for IT training.

  Based on the user's interests and career goals, suggest the most relevant courses.

  Interests and Goals: {{{interests}}}

  Provide a detailed list of course recommendations that align with the user's stated interests and goals.`,
});

const courseRecommendationFlow = ai.defineFlow(
  {
    name: 'courseRecommendationFlow',
    inputSchema: CourseRecommendationInputSchema,
    outputSchema: CourseRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
