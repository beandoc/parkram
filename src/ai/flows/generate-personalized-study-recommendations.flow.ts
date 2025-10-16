'use server';

import { ai } from '@/ai/genkit';
import {
  GeneratePersonalizedStudyRecommendationsInputSchema,
  GeneratePersonalizedStudyRecommendationsOutputSchema,
  type GeneratePersonalizedStudyRecommendationsInput,
  type GeneratePersonalizedStudyRecommendationsOutput,
} from './generate-personalized-study-recommendations.schema';

const prompt = ai.definePrompt({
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
});

export const generatePersonalizedStudyRecommendationsFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedStudyRecommendationsFlow',
    inputSchema: GeneratePersonalizedStudyRecommendationsInputSchema,
    outputSchema: GeneratePersonalizedStudyRecommendationsOutputSchema,
  },
  async (input: GeneratePersonalizedStudyRecommendationsInput): Promise<GeneratePersonalizedStudyRecommendationsOutput> => {
    const { output } = await prompt(input);
    return output!;
  }
);
