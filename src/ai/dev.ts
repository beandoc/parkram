import { config } from 'dotenv';
config();

import '@/ai/flows/generate-personalized-study-recommendations.ts';
import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/google-genai';

ai.init({
  plugins: [
    googleAI(),
  ],
  logLevel: 'debug',
  enableTracingAndMetrics: true,
});
