'use server';
/**
 * @fileOverview A flow that generates personalized study recommendations.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

export const GeneratePersonalizedStudyRecommendationsInputSchema = z.object({
  allModules: z.array(z.string()).describe('A list of all available modules.'),
  quizScores: z
    .record(z.string(), z.number())
    .describe('A record of quiz scores, where the key is the module title.'),
  moduleCompletion: z
    .record(z.string(), z.boolean())
    .describe(
      'A record of module completion status, where the key is the module title.'
    ),
});

export type GeneratePersonalizedStudyRecommendationsInput = z.infer<
  typeof GeneratePersonalizedStudyRecommendationsInputSchema
>;

export const GeneratePersonalizedStudyRecommendationsOutputSchema = z.object({
  recommendedModules: z
    .array(z.string())
    .describe('An array of up to 3 recommended module titles to study next.'),
  explanation: z
    .string()
    .describe(
      'A brief explanation for why these modules were recommended, written in a friendly and encouraging tone.'
    ),
});

export type GeneratePersonalizedStudyRecommendationsOutput = z.infer<
  typeof GeneratePersonalizedStudyRecommendationsOutputSchema
>;

const prompt = ai.definePrompt(
  {
    name: 'generatePersonalizedStudyRecommendationsPrompt',
    input: { schema: GeneratePersonalizedStudyRecommendationsInputSchema },
    output: { schema: GeneratePersonalizedStudyRecommendationsOutputSchema },

    prompt: `You are an AI study advisor for Parakram, an e-learning platform for paramedical training.

Your task is to analyze a student's progress and provide personalized recommendations for what they should focus on next.

Here is the student's data:
- All available modules: {{{json allModules}}}
- Their quiz scores for various modules: {{{json quizScores}}}
- Their completion status for each module: {{{json moduleCompletion}}}

Based on this data, please provide:
1.  A list of up to 3 recommended modules for the student to study next. Prioritize modules with low quiz scores (< 70%) or modules that have been started but not completed.
2.  A brief, friendly, and encouraging explanation for your recommendations.

Keep the explanation concise and motivational.
`,
  },
);

export async function generatePersonalizedStudyRecommendations(
  input: GeneratePersonalizedStudyRecommendationsInput
): Promise<GeneratePersonalizedStudyRecommendationsOutput> {
  const { output } = await prompt(input);
  return output!;
}
