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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  LayoutDashboard,
  Settings,
  Target,
  FileText,
  Video,
  BrainCircuit,
  LogOut,
  HelpCircle,
} from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { modules, user, userProgress } from "@/lib/data";
import { Icons } from "@/components/icons";
import AiRecommendations from "@/components/ai-recommendations";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const chartConfig = {
  score: {
    label: "Score",
    color: "hsl(var(--primary))",
  },
};

const avatar = PlaceHolderImages.find((img) => img.id === "user-avatar");

export default function DashboardPage() {
  const completedLessons = Object.values(userProgress.completion).filter(
    (c) => c
  ).length;
  const totalLessons = Object.keys(userProgress.completion).length;
  const completionPercentage = Math.round(
    (completedLessons / totalLessons) * 100
  );

  const quizScores = Object.values(userProgress.quizScores);
  const averageScore = Math.round(
    quizScores.reduce((a, b) => a + b, 0) / quizScores.length
  );

  const chartData = modules.map((module) => ({
    name: module.title.split(" ")[0],
    score:
      userProgress.quizScores[module.lessons[0]?.id] ||
      Math.floor(Math.random() * 40) + 40,
  }));

  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background font-body">
        <Sidebar
          variant="sidebar"
          collapsible="icon"
          className="border-r border-sidebar-border"
        >
          <SidebarHeader>
            <Link href="#" className="flex items-center gap-2">
              <Icons.logo className="size-8 text-primary" />
              <span className="text-lg font-semibold font-headline text-foreground group-data-[collapsible=icon]:hidden">
                Parakram
              </span>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton href="#" isActive>
                  <LayoutDashboard />
                  <span>Dashboard</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="#">
                  <BookOpen />
                  <span>All Courses</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="#">
                  <Target />
                  <span>My Progress</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="#">
                  <Settings />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
            <SidebarTrigger className="flex items-center justify-center" />
            <div className="w-full flex-1">
              <h1 className="text-lg font-semibold font-headline md:text-2xl">
                Dashboard
              </h1>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Image
                    src={avatar?.imageUrl ?? "/placeholder.svg"}
                    alt="User Avatar"
                    width={40}
                    height={40}
                    className="rounded-full"
                    data-ai-hint="person face"
                  />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none font-headline">
                      {user.name}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <HelpCircle className="mr-2 h-4 w-4" />
                  <span>Support</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </header>
          <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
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
                    The Cardiovascular System
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Anatomy & Physiology
                  </p>
                  <Button size="sm" className="mt-4">
                    Continue
                  </Button>
                </CardContent>
              </Card>
            </div>
            <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
              <Card className="xl:col-span-2">
                <CardHeader>
                  <CardTitle className="font-headline">
                    Performance by Module
                  </CardTitle>
                  <CardDescription>
                    Your recent quiz scores for each module.
                  </CardDescription>
                </CardHeader>
                <CardContent className="pl-2">
                  <ChartContainer
                    config={chartConfig}
                    className="min-h-[250px] w-full"
                  >
                    <BarChart accessibilityLayer data={chartData}>
                      <CartesianGrid vertical={false} />
                      <XAxis
                        dataKey="name"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        tickFormatter={(value) => value.slice(0, 3)}
                      />
                      <YAxis
                        tickLine={false}
                        axisLine={false}
                        tickMargin={10}
                        domain={[0, 100]}
                      />
                      <ChartTooltip
                        content={<ChartTooltipContent />}
                        cursor={false}
                      />
                      <ChartLegend content={<ChartLegendContent />} />
                      <Bar
                        dataKey="score"
                        fill="var(--color-score)"
                        radius={4}
                      />
                    </BarChart>
                  </ChartContainer>
                </CardContent>
              </Card>
              <AiRecommendations />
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
                            const isCompleted = userProgress.completion[lesson.id];
                            const quizScore = userProgress.quizScores[lesson.id];

                            return (
                              <li key={lesson.id} className="flex items-center justify-between p-2 rounded-md hover:bg-muted/50">
                                <div className="flex items-center gap-3">
                                  {lesson.type === 'video' ? <Video className="h-5 w-5 text-muted-foreground" /> : <FileText className="h-5 w-5 text-muted-foreground" />}
                                  <span className="font-medium">{lesson.title}</span>
                                  <span className="text-xs text-muted-foreground">({lesson.duration} mins)</span>
                                </div>
                                <div className="flex items-center gap-4">
                                {isCompleted && (
                                    <Badge variant={quizScore >= 70 ? "default" : "destructive"} className="bg-accent text-accent-foreground">
                                        Score: {quizScore}%
                                    </Badge>
                                )}
                                  <Badge variant={isCompleted ? "default" : "secondary"}>
                                    {isCompleted ? "Completed" : "Not Started"}
                                  </Badge>
                                  <Button variant="outline" size="sm">
                                    {isCompleted ? "Review" : "Start"}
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
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
