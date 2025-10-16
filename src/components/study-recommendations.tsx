"use client";

import { modules, userProgress } from "@/lib/data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Lightbulb, Target, BookCheck } from "lucide-react";
import { Separator } from "./ui/separator";

type Recommendation = {
  moduleId: string;
  moduleTitle: string;
  reason: string;
};

export default function StudyRecommendations() {
  const getRecommendations = (): Recommendation[] => {
    const recommendations: Recommendation[] = [];
    const recommendationSet = new Set<string>();

    // Rule 1: Recommend modules with low quiz scores
    for (const lessonId in userProgress.quizScores) {
      const score = userProgress.quizScores[lessonId];
      if (score < 70) {
        const module = modules.find((m) =>
          m.lessons.some((l) => l.id === lessonId)
        );
        if (module && !recommendationSet.has(module.id)) {
          recommendations.push({
            moduleId: module.id,
            moduleTitle: module.title,
            reason: `Your score in a quiz for this module was ${score}%.`,
          });
          recommendationSet.add(module.id);
        }
      }
    }

    // Rule 2: Recommend modules that are started but not completed
    for (const module of modules) {
      const lessons = module.lessons;
      const completedLessons = lessons.filter(
        (l) => userProgress.completion[l.id]
      ).length;
      const isStarted = completedLessons > 0 && completedLessons < lessons.length;

      if (isStarted && !recommendationSet.has(module.id)) {
        recommendations.push({
          moduleId: module.id,
          moduleTitle: module.title,
          reason: "You've started this module but haven't completed it yet.",
        });
        recommendationSet.add(module.id);
      }
    }

    return recommendations.slice(0, 3); // Limit to 3 recommendations
  };

  const recommendations = getRecommendations();

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Target className="h-5 w-5 text-primary" />
          Study Focus
        </CardTitle>
        <CardDescription>
          Based on your progress, here are some areas to focus on.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        {recommendations.length > 0 ? (
          <div className="space-y-4">
            <h4 className="font-semibold font-headline text-sm">
              Recommended Modules
            </h4>
            <ul className="space-y-3">
              {recommendations.map((rec, index) => (
                <li key={index}>
                  <p className="font-semibold">{rec.moduleTitle}</p>
                  <p className="text-sm text-muted-foreground">{rec.reason}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-4 bg-muted/50 rounded-lg">
            <BookCheck className="h-10 w-10 mb-4" />
            <p className="font-semibold">Great work!</p>
            <p className="text-sm mt-1">
              You're all caught up and your scores are looking good. Keep up the
              momentum!
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
