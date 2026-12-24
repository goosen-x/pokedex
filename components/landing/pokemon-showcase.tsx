"use client";

import { PokemonImage } from "@/components/pokemon/pokemon-image";
import Link from "next/link";
import { HoverLink } from "@/components/shared/hover-link";
import { formatPokemonName } from "@/lib/api/pokeapi";
import { SHOWCASE_ROW_1, SHOWCASE_ROW_2, type FamousPokemon } from "@/lib/constants/famous-pokemon";
import { TYPE_BG_COLORS } from "@/lib/types/pokemon";
import { Marquee } from "@/components/ui/marquee";
import { cn } from "@/lib/utils";

function PokemonCard({ id, name, type }: FamousPokemon) {
  return (
    <HoverLink href={`/pokemon/${id}`}>
      <div
        className={cn(
          "flex-shrink-0 w-32 rounded-xl p-4 text-white transition-transform hover:scale-105",
          TYPE_BG_COLORS[type]
        )}
      >
        <div className="flex justify-center">
          <PokemonImage
            pokemonId={id}
            alt={name}
            width={80}
            height={80}
            className="drop-shadow-lg"
          />
        </div>
        <p className="text-center font-medium text-sm mt-2 truncate">
          {formatPokemonName(name)}
        </p>
      </div>
    </HoverLink>
  );
}

export function PokemonShowcase() {
  return (
    <section id="pokemon" className="w-full py-16 xs:py-24 overflow-hidden">
      <h2 className="text-3xl xs:text-4xl sm:text-5xl font-bold tracking-tight text-center px-6">
        Discover All Pokemon
      </h2>
      <p className="mt-4 text-center text-muted-foreground max-w-2xl mx-auto px-6">
        From classic starters to legendary creatures
      </p>

      <div className="mt-12 relative">
        <Marquee pauseOnHover className="[--duration:60s]">
          {SHOWCASE_ROW_1.map((pokemon) => (
            <PokemonCard key={pokemon.id} {...pokemon} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:60s] mt-4">
          {SHOWCASE_ROW_2.map((pokemon) => (
            <PokemonCard key={pokemon.id} {...pokemon} />
          ))}
        </Marquee>

        {/* Gradient overlays */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-background to-transparent" />
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/pokemon"
          className="text-primary hover:underline font-medium"
        >
          View all 1000+ Pokemon →
        </Link>
      </div>
    </section>
  );
}
