'use client';

import { memo } from 'react';
import { PokemonImage } from '@/components/pokemon/pokemon-image';
import { HoverLink } from '@/components/shared/hover-link';
import { Badge } from '@/components/ui/badge';
import { formatPokemonName } from '@/lib/api/pokeapi';
import { TYPE_BG_COLORS, TYPE_COLORS, type PokemonSummary, type PokemonTypeName } from '@/lib/types/pokemon';
import { cn } from '@/lib/utils';

interface PokemonCardProps {
  pokemon: PokemonSummary;
}

export const PokemonCard = memo(function PokemonCard({ pokemon }: PokemonCardProps) {
  const primaryType = pokemon.types[0]?.type.name as PokemonTypeName;

  return (
    <HoverLink href={`/pokemon/${pokemon.id}`}>
      <div className="group relative flex items-center justify-between rounded-2xl p-4 pr-2 bg-card border transition-all hover:shadow-lg hover:scale-[1.02]">
        {/* Color accent stripe */}
        <div className={cn('absolute left-0 top-0 bottom-0 w-1.5 rounded-l-2xl', TYPE_BG_COLORS[primaryType])} />

        {/* Left side: Name and Types */}
        <div className="z-10 flex flex-col gap-2 pl-2 min-w-0 flex-1">
          <h3 className="text-base font-bold truncate">
            {formatPokemonName(pokemon.name)}
          </h3>

          {/* Pokemon Types */}
          <div className="flex flex-wrap gap-1">
            {pokemon.types.map((typeSlot) => {
              const typeName = typeSlot.type.name as PokemonTypeName;
              return (
                <Badge
                  key={typeName}
                  className={cn(
                    'rounded-full px-2 py-0.5 text-xs capitalize text-white',
                    TYPE_COLORS[typeName]
                  )}
                >
                  {typeName}
                </Badge>
              );
            })}
          </div>
        </div>

        {/* Right side: Pokemon Image */}
        <div className="relative h-20 w-20 flex-shrink-0">
          <PokemonImage
            pokemonId={pokemon.id}
            alt={pokemon.name}
            fill
            className="object-contain transition-transform group-hover:scale-110"
            sizes="80px"
            // Все видны на первом экране компьютера, но вперёд остальных файлов нужны только верхние
            priority={pokemon.id <= 4}
            loading={pokemon.id > 4 && pokemon.id <= 20 ? 'eager' : undefined}
          />
        </div>
      </div>
    </HoverLink>
  );
});
