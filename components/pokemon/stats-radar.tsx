'use client';

import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';

interface StatsRadarProps {
  data: { stat: string; value: number }[];
  color: string;
  compact?: boolean;
}

/** The radar itself. The chart library weighs 100 KB, so stats-chart.tsx loads this file separately. */
export function StatsRadar({ data, color, compact = false }: StatsRadarProps) {
  const chartConfig = {
    stat: {
      label: 'Base Stat',
      color,
    },
  } satisfies ChartConfig;

  return (
    <ChartContainer
      config={chartConfig}
      className="aspect-square w-full [&_.recharts-surface]:overflow-visible"
    >
      <RadarChart data={data}>
        {!compact && (
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel />}
          />
        )}
        <PolarAngleAxis
          dataKey="stat"
          tick={{ fontSize: compact ? 10 : 12, fill: '#e5e5e5' }}
        />
        <PolarGrid gridType="polygon" />
        <Radar
          dataKey="value"
          fill={color}
          fillOpacity={0.5}
          stroke={color}
          strokeWidth={2}
          dot={{
            r: compact ? 3 : 4,
            fillOpacity: 1,
            fill: color,
          }}
        />
      </RadarChart>
    </ChartContainer>
  );
}
