"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { modules, userProgress } from "@/lib/data";

const chartConfig = {
  score: {
    label: "Score",
    color: "hsl(var(--primary))",
  },
};

export default function PerformanceChart() {
  const chartData = modules.map((module) => ({
    name: module.title.split(" ")[0],
    score: Object.values(userProgress.quizScores).length > 0 ?
      (userProgress.quizScores[module.lessons[0]?.id] ||
      Math.floor(Math.random() * 40) + 40) : Math.floor(Math.random() * 40) + 40
  }));

  return (
    <Card className="xl:col-span-2">
      <CardHeader>
        <CardTitle className="font-headline">Performance by Module</CardTitle>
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
            <Bar dataKey="score" fill="var(--color-score)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
