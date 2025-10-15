'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { weeklyAttributeData } from '@/lib/data';

const chartConfig = {
  forca: {
    label: 'Força',
    color: 'hsl(var(--accent))',
  },
} satisfies ChartConfig;

export default function StatusCharts() {
  return (
    <Card className="bg-card/80 border border-primary/20 shadow-lg">
      <CardHeader>
        <CardTitle className="text-primary">Evolução Semanal da Força</CardTitle>
        <CardDescription>Seu progresso nos últimos 7 dias</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <LineChart
            accessibilityLayer
            data={weeklyAttributeData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
              stroke="hsl(var(--foreground))"
            />
             <YAxis 
                stroke="hsl(var(--foreground))"
                domain={['dataMin - 5', 'dataMax + 5']}
             />
            <Tooltip
              cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 2 }}
              content={<ChartTooltipContent indicator="line" labelClassName="text-background" className="bg-foreground text-background" />}
            />
            <Line
              dataKey="Força"
              type="monotone"
              stroke="var(--color-forca)"
              strokeWidth={3}
              dot={{
                fill: "var(--color-forca)",
                r: 5
              }}
              activeDot={{
                r: 7,
              }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
