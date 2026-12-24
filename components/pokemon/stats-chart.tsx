'use client';

import dynamic from 'next/dynamic';
import type { PokemonStat, PokemonTypeName } from '@/lib/types/pokemon';
import { TYPE_COLORS_HEX } from '@/lib/types/pokemon';

const StatsRadar = dynamic(() => import('./stats-radar').then((m) => m.StatsRadar), {
  ssr: false,
});

interface StatsChartProps {
  stats: PokemonStat[];
  type?: PokemonTypeName;
  compact?: boolean; // Hide stats table, only show chart
}

// Названия статов для отображения
const STAT_NAMES: Record<string, string> = {
  hp: 'HP',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
  speed: 'Speed',
};

export function StatsChart({ stats, type, compact = false }: StatsChartProps) {
  const total = stats.reduce((sum, stat) => sum + stat.base_stat, 0);
  const typeColor = type ? TYPE_COLORS_HEX[type] : '#3b82f6';

  const chartData = stats.map((stat) => ({
    stat: STAT_NAMES[stat.stat.name] || stat.stat.name,
    value: stat.base_stat,
  }));

  if (compact) {
    return (
      <div className="aspect-square w-full max-w-[200px] mx-auto">
        <StatsRadar data={chartData} color={typeColor} compact />
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row gap-16 sm:justify-between items-center sm:items-start">
      {/* The box keeps the place of the chart until its code is loaded */}
      <div className="aspect-square w-full max-w-[260px] flex-shrink-0">
        <StatsRadar data={chartData} color={typeColor} />
      </div>

      {/* Stats Table */}
      <div className="flex-1 space-y-2 text-sm w-full">
        {stats.map((stat) => (
          <div key={stat.stat.name} className="flex justify-between">
            <span className="text-muted-foreground">
              {STAT_NAMES[stat.stat.name] || stat.stat.name}
            </span>
            <span className="font-semibold">{stat.base_stat}</span>
          </div>
        ))}
        <div className="flex justify-between border-t pt-2 mt-2">
          <span className="font-semibold">Total</span>
          <span className="font-bold">{total}</span>
        </div>
      </div>
    </div>
  );
}
