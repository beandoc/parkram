'use server';
/**
 * @fileOverview A flow that generates personalized study recommendations.
 */

import { generatePersonalizedStudyRecommendationsFlow } from '@/ai/flows/generate-personalized-study-recommendations.flow';
import type { GeneratePersonalizedStudyRecommendationsInput } from '@/ai/flows/generate-personalized-study-recommendations.schema';

export async function generatePersonalizedStudyRecommendations(
  input: GeneratePersonalizedStudyRecommendationsInput
) {
  return await generatePersonalizedStudyRecommendationsFlow(input);
}
