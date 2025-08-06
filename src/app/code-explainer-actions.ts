
'use server';

import { z } from 'zod';
import { explainConcept } from '@/ai/flows/code-explainer-flow';

const explainSchema = z.object({
  concept: z.string().min(2, { message: 'Concept must be at least 2 characters.' }),
});

export type ExplainState = {
  message: string;
  data?: {
    explanation: string;
  } | null;
  errors?: {
    concept?: string[];
  } | null;
};

export async function getExplanation(
  prevState: ExplainState,
  formData: FormData
): Promise<ExplainState> {
  const validatedFields = explainSchema.safeParse({
    concept: formData.get('concept'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Error: Please check the form fields.',
      errors: validatedFields.error.flatten().fieldErrors,
      data: null,
    };
  }

  const { concept } = validatedFields.data;

  try {
    const explanation = await explainConcept({ concept });
    if (!explanation) {
      throw new Error('No explanation was generated.');
    }
    return {
      message: 'Success!',
      data: { explanation },
      errors: null,
     };
  } catch (error) {
    console.error('Error getting explanation:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return {
        message: `Sorry, we could not generate an explanation at this time. Please try again later.`,
        data: null,
        errors: null,
    };
  }
}
