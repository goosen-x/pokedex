import { HoverLink } from '@/components/shared/hover-link';
import { Reveal } from '@/components/shared/reveal';
import { POKEMON_TYPES, TYPE_BG_COLORS, type PokemonTypeName } from '@/lib/types/pokemon';
import { cn } from '@/lib/utils';

const TYPE_ICONS: Record<PokemonTypeName, string> = {
  normal: '⚪',
  fire: '🔥',
  water: '💧',
  grass: '🌿',
  electric: '⚡',
  ice: '❄️',
  fighting: '🥊',
  poison: '☠️',
  ground: '🌍',
  flying: '🕊️',
  psychic: '🔮',
  bug: '🐛',
  rock: '🪨',
  ghost: '👻',
  dragon: '🐉',
  dark: '🌑',
  steel: '⚙️',
  fairy: '✨',
};

export function TypeExplorer() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <Reveal className="text-center mb-12 transition duration-500 ease-out not-data-shown:opacity-0 not-data-shown:translate-y-5">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">
            Explore by Type
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover Pokemon based on their elemental types.
            Each type has unique strengths and weaknesses.
          </p>
        </Reveal>

        <Reveal className="group grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-3">
          {POKEMON_TYPES.map((type, index) => (
            <div
              key={type}
              className="transition duration-300 ease-out group-not-data-shown:opacity-0 group-not-data-shown:translate-y-5"
              style={{ transitionDelay: `${100 + index * 100}ms` }}
            >
              <HoverLink href={`/pokemon?type=${type}`}>
                <div
                  className={cn(
                    'flex flex-col items-center justify-center p-4 rounded-xl cursor-pointer transition duration-200 hover:scale-103 active:scale-98',
                    TYPE_BG_COLORS[type],
                    `hover:glow-md glow-${type}`
                  )}
                >
                  <span className="text-2xl mb-1">{TYPE_ICONS[type]}</span>
                  <span className="text-white text-xs font-semibold capitalize">
                    {type}
                  </span>
                </div>
              </HoverLink>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
