'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { modules, userProgress } from '@/lib/data';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Lightbulb, BookCheck } from 'lucide-react';
import { Badge } from './ui/badge';

export default function StudyFocus() {
  const recommendations = useMemo(() => {
    const recommendedModules = new Set<string>();
    const reasons: { [key: string]: string } = {};

    // 1. Find modules with low quiz scores (< 70)
    for (const lessonId in userProgress.quizScores) {
      if (userProgress.quizScores[lessonId] < 70) {
        const module = modules.find((m) =>
          m.lessons.some((l) => l.id === lessonId)
        );
        if (module && !recommendedModules.has(module.title)) {
          recommendedModules.add(module.title);
          reasons[module.title] = `You scored below 70% on a quiz in this module.`;
        }
      }
    }

    // 2. Find modules that are started but not completed
    for (const module of modules) {
      if (recommendedModules.size >= 3) break;

      const lessons = module.lessons;
      const completedLessons = lessons.filter(
        (l) => userProgress.completion[l.id]
      ).length;
      const isStarted = completedLessons > 0;
      const isCompleted = completedLessons === lessons.length;

      if (isStarted && !isCompleted && !recommendedModules.has(module.title)) {
        recommendedModules.add(module.title);
        reasons[module.title] = `You've started this module but haven't completed it yet.`;
      }
    }
    
    // 3. If still not enough recommendations, suggest next unstarted modules
    if (recommendedModules.size < 3) {
        for (const module of modules) {
            if (recommendedModules.size >= 3) break;
            const isStarted = module.lessons.some(l => userProgress.completion[l.id]);
            if (!isStarted && !recommendedModules.has(module.title)) {
                recommendedModules.add(module.title);
                reasons[module.title] = `This is a great place to start a new topic.`;
            }
        }
    }

    return Array.from(recommendedModules)
      .slice(0, 3)
      .map((title) => ({
        title,
        reason: reasons[title],
        moduleId: modules.find(m => m.title === title)!.id,
      }));
  }, []);

  if (recommendations.length === 0) {
    return (
        <Card className="h-full flex flex-col">
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                <BookCheck className="h-5 w-5 text-primary" />
                All Caught Up!
                </CardTitle>
                <CardDescription>
                You've made great progress.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col items-center justify-center text-center">
                <p className="text-muted-foreground">
                    You have no specific recommendations right now. Feel free to explore any module you'd like to review or start.
                </p>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-primary" />
          Your Study Focus
        </CardTitle>
        <CardDescription>
          Here are some recommended areas to focus on next based on your progress.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        {recommendations.map((rec, index) => (
          <div key={index} className="p-3 bg-muted/50 rounded-lg">
            <h4 className="font-semibold font-headline text-base">{rec.title}</h4>
            <p className="text-sm text-muted-foreground mt-1">{rec.reason}</p>
             <Button size="sm" variant="link" asChild className="p-0 h-auto mt-2">
                <Link href={`#${rec.moduleId}`}>Jump to Module</Link>
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
