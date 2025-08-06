
'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing career advice and motivational quotes.
 *
 * @exports careerAdvisor - An async function that takes a user's goal and returns advice and a quote.
 * @exports CareerAdvisorInput - The input type for the careerAdvisor function.
 * @exports CareerAdvisorOutput - The output type for the careerAdvisor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CareerAdvisorInputSchema = z.object({
  goal: z
    .string()
    .describe('The user\'s career goal or ambition.'),
});
export type CareerAdvisorInput = z.infer<typeof CareerAdvisorInputSchema>;

const CareerAdvisorOutputSchema = z.object({
  advice: z
    .string()
    .describe('A short, actionable paragraph of advice to help the user achieve their goal.'),
  quote: z
    .string()

    .describe('An inspirational quote related to career development, goals, or success.'),
});
export type CareerAdvisorOutput = z.infer<typeof CareerAdvisorOutputSchema>;

export async function careerAdvisor(input: CareerAdvisorInput): Promise<CareerAdvisorOutput> {
  return careerAdvisorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'careerAdvisorPrompt',
  input: {schema: CareerAdvisorInputSchema},
  output: {schema: CareerAdvisorOutputSchema},
  prompt: `You are an encouraging and wise career advisor. Your goal is to provide a user with a piece of actionable advice and a motivational quote based on their stated career goal.

User's Goal: {{{goal}}}

Your response must include:
1.  **advice**: A short, single paragraph of practical, actionable advice to help the user get started on their goal.
2.  **quote**: A well-known, inspirational quote relevant to their ambition. Provide only the quote itself.`,
});

const careerAdvisorFlow = ai.defineFlow(
  {
    name: 'careerAdvisorFlow',
    inputSchema: CareerAdvisorInputSchema,
    outputSchema: CareerAdvisorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate career advice.');
    }
    return output;
  }
);
