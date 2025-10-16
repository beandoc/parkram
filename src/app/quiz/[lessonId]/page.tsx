
'use client';

import { useState, useEffect } from 'react';
import { notFound, useParams, useRouter } from 'next/navigation';
import { modules } from '@/lib/data';
import type { Quiz, QuizQuestion } from '@/lib/quiz-data';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  RadioGroup,
  RadioGroupItem,
} from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';

export default function QuizPage() {
  const params = useParams();
  const router = useRouter();
  const lessonId = params.lessonId as string;

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  
  const lesson = modules.flatMap((m) => m.lessons).find((l) => l.id === lessonId);

  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const quizData = await import(`@/lib/quizzes/${lessonId}.json`);
        setQuiz(quizData.default);
      } catch (error) {
        console.error("Failed to load quiz data", error);
        setQuiz(null); // Or handle as a "not found" case
      } finally {
        setLoading(false);
      }
    };

    if (lessonId) {
      fetchQuiz();
    }
  }, [lessonId]);


  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!quiz || !lesson) {
    notFound();
  }

  const handleAnswerChange = (questionIndex: number, answer: string) => {
    setAnswers((prev) => ({ ...prev, [questionIndex]: answer }));
  };

  const handleSubmit = () => {
    let newScore = 0;
    quiz.questions.forEach((q, index) => {
      if (answers[index] === q.correctAnswer) {
        newScore++;
      }
    });
    setScore(newScore);
    setSubmitted(true);
  };

  const scorePercentage = Math.round((score / quiz.questions.length) * 100);

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Quiz: {lesson.title}</CardTitle>
          <CardDescription>
            Test your knowledge from this lesson.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!submitted ? (
            <form>
              <div className="space-y-8">
                {quiz.questions.map((q, index) => (
                  <div key={index}>
                    <p className="font-semibold mb-4">{`${index + 1}. ${q.question}`}</p>
                    <RadioGroup
                      onValueChange={(value) => handleAnswerChange(index, value)}
                    >
                      <div className="space-y-2">
                        {q.options.map((option, optionIndex) => (
                          <div key={optionIndex} className="flex items-center space-x-2">
                            <RadioGroupItem value={option} id={`q${index}-o${optionIndex}`} />
                            <Label htmlFor={`q${index}-o${optionIndex}`}>{option}</Label>
                          </div>
                        ))}
                      </div>
                    </RadioGroup>
                  </div>
                ))}
              </div>
            </form>
          ) : (
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">Quiz Complete!</h2>
              <p className="text-lg mb-4">Your Score</p>
              <p className={`text-6xl font-bold mb-6 ${scorePercentage >= 70 ? 'text-primary' : 'text-destructive'}`}>
                {scorePercentage}%
              </p>
              <div className="space-y-6 text-left">
                {quiz.questions.map((q, index) => (
                  <div key={index} className="p-4 rounded-lg bg-muted/50">
                    <p className="font-semibold mb-2">{q.question}</p>
                    <p className="text-sm">Your answer: {answers[index] || "Not answered"}</p>
                    <p className="text-sm">Correct answer: {q.correctAnswer}</p>
                     <div className="flex items-center mt-2">
                        {answers[index] === q.correctAnswer ? (
                            <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                        ) : (
                            <XCircle className="h-5 w-5 text-destructive mr-2" />
                        )}
                        <span className={`text-sm font-medium ${answers[index] === q.correctAnswer ? 'text-green-600' : 'text-destructive'}`}>
                             {answers[index] === q.correctAnswer ? 'Correct' : 'Incorrect'}
                        </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-end">
          {submitted ? (
            <Button onClick={() => router.push(`/lessons/${lessonId}`)}>
              Back to Lesson
            </Button>
          ) : (
            <Button onClick={handleSubmit}>Submit Quiz</Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
