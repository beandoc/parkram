'use client';

import Image from "next/image";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  BookOpen,
  ChevronRight,
  Target,
  FileText,
  Video,
  BrainCircuit,
  ClipboardCheck,
  CheckCircle,
  PlayCircle,
} from "lucide-react";
import { modules, userProgress, user } from "@/lib/data";
import PerformanceChart from "@/components/performance-chart";
import StudyRecommendations from "@/components/study-recommendations";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const avatar = PlaceHolderImages.find((img) => img.id === "user-avatar");

export default function DashboardPage() {
  const completedLessons = Object.values(userProgress.completion).filter(
    (c) => c
  ).length;
  const totalLessons = modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const completionPercentage =
    totalLessons > 0
      ? Math.round((completedLessons / totalLessons) * 100)
      : 0;

  const quizScores = Object.values(userProgress.quizScores);
  const averageScore =
    quizScores.length > 0
      ? Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length)
      : 0;
      
  const lastCompletedLesson = modules.flatMap(m => m.lessons).find(l => userProgress.completion[l.id]);
  const nextLesson = lastCompletedLesson ? modules.flatMap(m => m.lessons)[modules.flatMap(m => m.lessons).findIndex(l => l.id === lastCompletedLesson.id) + 1] : modules[0].lessons[0];


  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline">Welcome back, {user.name.split(' ')[1]}!</h1>
        <p className="text-muted-foreground mt-1">Let's continue your learning journey.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium font-headline">
              Overall Progress
            </CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completionPercentage}%</div>
            <p className="text-xs text-muted-foreground">
              {completedLessons} of {totalLessons} lessons completed
            </p>
            <Progress value={completionPercentage} className="mt-4 h-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium font-headline">
              Average Score
            </CardTitle>
            <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageScore}%</div>
            <p className="text-xs text-muted-foreground">
              Across all quizzes
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium font-headline">
              Modules Started
            </CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {
                modules.filter((m) =>
                  m.lessons.some((l) => userProgress.completion[l.id])
                ).length
              }
            </div>
            <p className="text-xs text-muted-foreground">
              out of {modules.length} total modules
            </p>
          </CardContent>
        </Card>
        <Card className="bg-primary/10 border-primary/40">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium font-headline">
              Next Lesson
            </CardTitle>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-base font-semibold">
              {nextLesson?.title}
            </div>
            <p className="text-xs text-muted-foreground">
              {modules.find(m => m.lessons.some(l => l.id === nextLesson?.id))?.title}
            </p>
            <Button size="sm" className="mt-4" asChild>
              <Link href={`/lessons/${nextLesson?.id}`}>Continue</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <PerformanceChart />
        <StudyRecommendations />
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">
            My Learning Path
          </CardTitle>
          <CardDescription>
            Browse and continue your paramedical training modules.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {modules.map((module) => (
              <AccordionItem value={module.id} key={module.id}>
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-4">
                    <div className="bg-accent/20 p-3 rounded-md">
                      <BrainCircuit className="h-6 w-6 text-accent-foreground" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-left font-headline">
                        {module.title}
                      </h3>
                      <p className="text-sm text-muted-foreground text-left">
                        {module.description}
                      </p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-2 pl-8 pr-4 py-2 border-l ml-6">
                    {module.lessons.map((lesson) => {
                      const isCompleted = userProgress.completion[lesson.id as keyof typeof userProgress.completion];
                      const quizScore = userProgress.quizScores[lesson.id as keyof typeof userProgress.quizScores];

                      return (
                        <li key={lesson.id} className="flex items-center justify-between p-2 rounded-md hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-3">
                            {isCompleted ? (
                              <CheckCircle className="h-5 w-5 text-green-500" />
                            ) : (
                              <PlayCircle className="h-5 w-5 text-muted-foreground" />
                            )}
                            <div>
                                <span className="font-medium">{lesson.title}</span>
                                <p className="text-xs text-muted-foreground">
                                    {lesson.type === 'video' ? <Video className="inline-block h-3 w-3 mr-1"/> : <FileText className="inline-block h-3 w-3 mr-1" />}
                                    {lesson.duration} mins
                                </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                          {isCompleted && quizScore !== undefined && (
                              <Badge variant={quizScore >= 70 ? "default" : "destructive"} className="bg-accent text-accent-foreground">
                                  Score: {quizScore}%
                              </Badge>
                          )}
                            
                            <Button variant="outline" size="sm" asChild>
                              <Link href={`/lessons/${lesson.id}`}>
                                {isCompleted ? "Review" : "Start"}
                              </Link>
                            </Button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </>
  );
}
