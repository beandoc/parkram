'use server';
/**
 * @fileOverview Generates personalized study recommendations based on quiz scores and module completion.
 *
 * - generatePersonalizedStudyRecommendations - A function that generates personalized study recommendations.
 * - GeneratePersonalizedStudyRecommendationsInput - The input type for the generatePersonalizedStudyRecommendations function.
 * - GeneratePersonalizedStudyRecommendationsOutput - The return type for the generatePersonalizedStudyRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedStudyRecommendationsInputSchema = z.object({
  quizScores: z
    .record(z.number())
    .describe('A map of quiz names to scores (0-100).'),
  moduleCompletion: z
    .record(z.boolean())
    .describe('A map of module names to completion status (true/false).'),
  allModules: z
    .array(z.string())
    .describe('A list of all available module names')
});
export type GeneratePersonalizedStudyRecommendationsInput = z.infer<
  typeof GeneratePersonalizedStudyRecommendationsInputSchema
>;

const GeneratePersonalizedStudyRecommendationsOutputSchema = z.object({
  recommendedModules: z
    .array(z.string())
    .describe(
      'A list of module names recommended for further review, in order of priority.'
    ),
  explanation: z
    .string()
    .describe(
      'A brief explanation of why these modules were recommended.'
    ),
});
export type GeneratePersonalizedStudyRecommendationsOutput = z.infer<
  typeof GeneratePersonalizedStudyRecommendationsOutputSchema
>;

export async function generatePersonalizedStudyRecommendations(
  input: GeneratePersonalizedStudyRecommendationsInput
): Promise<GeneratePersonalizedStudyRecommendationsOutput> {
  return generatePersonalizedStudyRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedStudyRecommendationsPrompt',
  input: {
    schema: GeneratePersonalizedStudyRecommendationsInputSchema,
  },
  output: {schema: GeneratePersonalizedStudyRecommendationsOutputSchema},
  prompt: `You are a study recommendation assistant.  Given the following user's quiz scores and module completion data, recommend specific modules for them to review, and explain why.

Quiz Scores:
{{#each quizScores}}  {{@key}}: {{this}}
{{/each}}

Module Completion:
{{#each moduleCompletion}}  {{@key}}: {{this}}
{{/each}}

Available Modules:
{{#each allModules}}  - {{this}}
{{/each}}

Based on this data, which modules should the user focus on reviewing? Be specific, and explain your reasoning.
`,
});

const generatePersonalizedStudyRecommendationsFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedStudyRecommendationsFlow',
    inputSchema: GeneratePersonalizedStudyRecommendationsInputSchema,
    outputSchema: GeneratePersonalizedStudyRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
