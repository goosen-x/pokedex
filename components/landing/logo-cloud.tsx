import { PokemonImage } from "@/components/pokemon/pokemon-image";
import { HoverLink } from "@/components/shared/hover-link";
import { formatPokemonName } from "@/lib/api/pokeapi";
import { HERO_POKEMON } from "@/lib/constants/famous-pokemon";
import { TYPE_BG_COLORS } from "@/lib/types/pokemon";
import { cn } from "@/lib/utils";

export function LogoCloud() {
  return (
    <div className="mt-12 xs:mt-16">
      <p className="text-center text-muted-foreground">
        Meet some legendary Pokemon
      </p>
      <div className="mt-6 flex items-center justify-center flex-wrap gap-3 px-4">
        {HERO_POKEMON.map(({ id, name, type }) => (
          <HoverLink
            key={id}
            href={`/pokemon/${id}`}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-transform hover:scale-105",
              TYPE_BG_COLORS[type],
              "text-white"
            )}
          >
            <PokemonImage
              pokemonId={id}
              alt={name}
              width={24}
              height={24}
              className="w-6 h-6"
            />
            <span className="font-medium text-xs">
              {formatPokemonName(name)}
            </span>
          </HoverLink>
        ))}
      </div>
    </div>
  );
}
