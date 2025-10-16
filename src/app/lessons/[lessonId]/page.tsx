
import { modules } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ChevronLeft, ChevronRight, BookText } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Suspense } from "react";

async function LessonContent({ lessonId }: { lessonId: string }) {
  let lessonContent;
  try {
    lessonContent = await import(`@/lib/content/${lessonId}.json`);
  } catch (error) {
    // If content doesn't exist, we can show a placeholder.
    return <div>Lesson content not available yet.</div>;
  }
  
  const renderContent = (content: any) => {
    return content.map((item: any, index: number) => {
      switch (item.type) {
        case 'h2':
          return <h2 key={index} className="text-3xl font-bold mb-4 font-headline">{item.text}</h2>;
        case 'h3':
          return <h3 key={index} className="text-2xl font-bold mb-2 font-headline">{item.text}</h3>;
        case 'h4':
            return <h4 key={index} className="text-xl font-bold mb-2 font-headline">{item.text}</h4>;
        case 'h5':
            return <h5 key={index} className="text-lg font-bold mb-2 font-headline">{item.text}</h5>;
        case 'p':
          return <p key={index} className="mb-4">{item.text}</p>;
        case 'ul':
          return <ul key={index} className="list-disc pl-5 mb-4 space-y-2">{item.items.map((li: any, i: number) => renderContent([li]))}</ul>;
        case 'li':
            if (typeof item.text === 'string') {
                 return <li key={index} dangerouslySetInnerHTML={{ __html: item.text }}></li>;
            }
            return <li key={index}>{item.text.map((p: any, i: number) => renderContent([p]))}</li>;
        case 'img':
          return <Image key={index} src={item.src} alt={item.alt} width={item.width} height={item.height} className="mx-auto my-4 rounded-lg" data-ai-hint={item.hint} />;
        case 'table':
          return (
            <table key={index} className="w-full text-left border-collapse mb-4">
              <thead>
                <tr>
                  {item.headers.map((header: string, i: number) => (
                    <th key={i} className="border p-2">{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {item.rows.map((row: string[], i: number) => (
                  <tr key={i}>
                    {row.map((cell: string, j: number) => (
                      <td key={j} className="border p-2">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )
        default:
          return null;
      }
    });
  };

  return (
    <Tabs defaultValue="en" className="w-full">
      <div className="flex justify-end">
          <TabsList>
              <TabsTrigger value="en">English</TabsTrigger>
              <TabsTrigger value="hi">हिंदी</TabsTrigger>
          </TabsList>
      </div>
      <TabsContent value="en">
          <article className="prose lg:prose-xl dark:prose-invert bg-card p-8 rounded-lg shadow-md mt-4">
              {renderContent(lessonContent.en)}
          </article>
      </TabsContent>
      <TabsContent value="hi">
          <article className="prose lg:prose-xl dark:prose-invert bg-card p-8 rounded-lg shadow-md mt-4">
              {renderContent(lessonContent.hi)}
          </article>
      </TabsContent>
    </Tabs>
  )
}


export default async function LessonPage({
  params,
}: {
  params: { lessonId: string };
}) {
  const lesson = modules
    .flatMap((module) => module.lessons)
    .find((lesson) => lesson.id === params.lessonId);

  let quizExists = false;
  try {
    await import(`@/lib/quizzes/${params.lessonId}.json`);
    quizExists = true;
  } catch (error) {
    // Quiz doesn't exist, which is fine
  }


  const allLessons = modules.flatMap((module) => module.lessons);
  const currentLessonIndex = allLessons.findIndex(
    (l) => l.id === params.lessonId
  );
  const previousLesson = allLessons[currentLessonIndex - 1];
  const nextLesson = allLessons[currentLessonIndex + 1];

  if (!lesson) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold font-headline">{lesson.title}</h1>
        {quizExists && (
          <Button asChild>
            <Link href={`/quiz/${lesson.id}`} className="flex items-center">
              <BookText className="h-4 w-4 mr-2" />
              Take Quiz
            </Link>
          </Button>
        )}
      </div>
      
      <Suspense fallback={<div>Loading lesson...</div>}>
        <LessonContent lessonId={params.lessonId} />
      </Suspense>


      <div className="mt-8 flex justify-between">
        {previousLesson ? (
          <Button asChild variant="outline">
            <Link href={`/lessons/${previousLesson.id}`} className="flex items-center">
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous: {previousLesson.title}
            </Link>
          </Button>
        ) : <div />}
        {nextLesson && (
          <Button asChild>
            <Link href={`/lessons/${nextLesson.id}`} className="flex items-center">
              Next: {nextLesson.title}
              <ChevronRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}
