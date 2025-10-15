'use client';

import * as React from "react"
import { Pie, PieChart, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartContainer, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { successRateData } from '@/lib/data';

const chartConfig = {
    sucesso: {
        label: "Sucesso",
        color: "hsl(var(--accent))",
    },
    falha: {
        label: "Falha",
        color: "hsl(var(--destructive))",
    },
} satisfies ChartConfig;

export default function MissionCharts() {
  return (
    <Card className="flex flex-col bg-card/80 border border-primary/20 shadow-lg">
      <CardHeader className="items-center pb-0">
        <CardTitle className="text-primary">Taxa de Sucesso Semanal</CardTitle>
        <CardDescription>Percentual de missões concluídas</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square h-[250px]"
        >
          <PieChart>
            <Tooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel indicator="dot" className="bg-foreground text-background" />}
            />
            <Pie
              data={successRateData}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              strokeWidth={5}
              stroke="hsl(var(--background))"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
