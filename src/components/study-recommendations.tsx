'use client';

import { useState } from 'react';
import { generatePersonalizedStudyRecommendations } from '@/ai/flows/generate-personalized-study-recommendations';
import type { GeneratePersonalizedStudyRecommendationsOutput } from '@/ai/flows/generate-personalized-study-recommendations.schema';
import { modules, userProgress } from '@/lib/data';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Lightbulb, Loader2, Sparkles } from 'lucide-react';
import { Separator } from './ui/separator';

export default function StudyRecommendations() {
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] =
    useState<GeneratePersonalizedStudyRecommendationsOutput | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setRecommendations(null);

    const allModuleNames = modules.map((m) => m.title);
    const quizScoresWithModuleTitle = Object.fromEntries(
      Object.entries(userProgress.quizScores).map(([lessonId, score]) => {
        const module = modules.find((m) => m.lessons.some((l) => l.id === lessonId));
        return [module ? module.title : 'Unknown Module', score];
      })
    );
    const moduleCompletionWithModuleTitle = Object.fromEntries(
      modules.map((module) => [
        module.title,
        module.lessons.every((l) => userProgress.completion[l.id]),
      ])
    );

    try {
      const result = await generatePersonalizedStudyRecommendations({
        quizScores: quizScoresWithModuleTitle,
        moduleCompletion: moduleCompletionWithModuleTitle,
        allModules: allModuleNames,
      });
      setRecommendations(result);
    } catch (error) {
      console.error('Failed to generate recommendations:', error);
      // You could add a state to show an error message to the user
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          AI Study Advisor
        </CardTitle>
        <CardDescription>
          Get personalized recommendations on what to study next based on your
          performance.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
            <Loader2 className="h-8 w-8 animate-spin mb-4" />
            <p className="font-semibold">Analyzing your progress...</p>
            <p className="text-sm">This may take a moment.</p>
          </div>
        ) : recommendations ? (
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold font-headline text-sm">
                Recommended Modules
              </h4>
              <ul className="mt-2 space-y-2">
                {recommendations.recommendedModules.map((module, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                      {index + 1}
                    </div>
                    <span className="flex-1">{module}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Separator />
            <div>
              <h4 className="font-semibold font-headline text-sm">Reasoning</h4>
              <p className="mt-2 text-sm text-muted-foreground">
                {recommendations.explanation}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-4 bg-muted/50 rounded-lg">
            <Lightbulb className="h-10 w-10 mb-4" />
            <p className="font-semibold">Ready for some guidance?</p>
            <p className="text-sm mt-1">
              Click the button below to let our AI find the best areas for you
              to focus on.
            </p>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleGenerate} disabled={loading} className="w-full">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              {recommendations
                ? 'Generate New Recommendations'
                : 'Get Recommendations'}
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
