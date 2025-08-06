
'use server';
/**
 * @fileOverview An AI flow to explain coding concepts simply.
 *
 * - explainConcept - A function that explains a coding concept.
 * - ExplainConceptInput - The input type for the explainConcept function.
 * - ExplainConceptOutput - The return type for the explainConcept function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const ExplainConceptInputSchema = z.object({
  concept: z.string().describe('The coding concept to explain.'),
});
export type ExplainConceptInput = z.infer<typeof ExplainConceptInputSchema>;

const ExplainConceptOutputSchema = z.string().describe('A simple, easy-to-understand explanation of the concept.');
export type ExplainConceptOutput = z.infer<typeof ExplainConceptOutputSchema>;

const codeExplainerPrompt = ai.definePrompt({
  name: 'codeExplainerPrompt',
  input: { schema: ExplainConceptInputSchema },
  output: { format: 'text' },
  prompt: `You are an expert programming teacher who specializes in making complex topics easy to understand for beginners.

Explain the following coding concept in a simple, concise, and friendly way. Use an analogy if it helps. Avoid technical jargon as much as possible.

Concept: {{{concept}}}
`,
});

const explainConceptFlow = ai.defineFlow(
  {
    name: 'explainConceptFlow',
    inputSchema: ExplainConceptInputSchema,
    outputSchema: ExplainConceptOutputSchema,
  },
  async (input) => {
    const { text } = await codeExplainerPrompt(input);
    return text;
  }
);

export async function explainConcept(input: ExplainConceptInput): Promise<ExplainConceptOutput> {
  const result = await explainConceptFlow(input);
  return result;
}
