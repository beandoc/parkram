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
