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
    .describe('A list of courses recommended for the user, formatted as a single string. Use markdown for titles and lists.'),
});
export type CourseRecommendationOutput = z.infer<typeof CourseRecommendationOutputSchema>;

export async function courseRecommendation(input: CourseRecommendationInput): Promise<CourseRecommendationOutput> {
  return courseRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'courseRecommendationPrompt',
  input: {schema: CourseRecommendationInputSchema},
  output: {schema: CourseRecommendationOutputSchema},
  prompt: `You are an AI assistant for an IT training company called Zanvy Soft Tech. Your goal is to provide personalized course recommendations.

Based on the user's interests and career goals, suggest 2-3 of the most relevant courses from the following list: 'Full-Stack Java Developer', 'Full-Stack Python Developer', 'AI & Machine Learning', 'JavaScript Developer', 'React Developer', 'SQL Developer'.

User Interests and Goals: {{{interests}}}

Your response should be a single string.
For each recommendation:
- Start with the course title as a heading (e.g., '### Full-Stack Python Developer').
- Follow with a brief paragraph explaining why it's a good fit for the user.
- Add a short bulleted list of key skills they will learn.`,
});

const courseRecommendationFlow = ai.defineFlow(
  {
    name: 'courseRecommendationFlow',
    inputSchema: CourseRecommendationInputSchema,
    outputSchema: CourseRecommendationOutputSchema,
  },
  async input => {
    const {text} = await ai.generate({
        prompt: prompt.prompt,
        input: input,
        model: 'googleai/gemini-1.5-flash-preview',
    });
    return { recommendations: text };
  }
);
