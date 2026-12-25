import type { Metadata } from 'next';
import { formatPokemonId, formatPokemonName } from '@/lib/api/pokeapi';
import type { Pokemon, PokemonSpecies } from '@/lib/types/pokemon';

const ARTWORK = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork';

/** Title and description of one card, built from the same data the page shows */
export function pokemonMetadata(pokemon: Pokemon, species: PokemonSpecies | null): Metadata {
  const name = formatPokemonName(pokemon.name);
  const types = pokemon.types.map(({ type }) => formatPokemonName(type.name)).join(' and ');
  const genus = species?.genera[0]?.genus.replace('Pokémon', 'Pokemon');
  const title = `${name} ${formatPokemonId(pokemon.id)}: stats, evolution, moves | Pokedex`;
  const description = `${name} is ${genus ? `the ${genus}` : 'a Pokemon'}, ${types} type. See its base stats, abilities, moves, evolution chain and artwork.`;
  const url = `/pokemon/${pokemon.id}`;

  return {
    title,
    description,
    // The card also opens by name (/pokemon/pikachu): search engines should keep one address
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Pokedex',
      type: 'website',
      images: [{ url: `${ARTWORK}/${pokemon.id}.png`, width: 475, height: 475, alt: name }],
    },
  };
}
