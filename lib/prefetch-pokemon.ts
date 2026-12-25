import { unstable_cache } from 'next/cache';
import { QueryClient } from '@tanstack/react-query';
import {
  getPokemonList,
  getPokemon,
  getPokemonSummary,
  getPokemonSpecies,
  getEvolutionChain,
  extractEvolutionChainId,
} from '@/lib/api/pokeapi';
import type { PokemonSummary } from '@/lib/types/pokemon';

const POKEMON_PER_PAGE = 24;

/** Данные покемонов не меняются: сервер спрашивает PokeAPI о каждом раз в месяц, а не при каждом открытии страницы */
const MONTH = 60 * 60 * 24 * 30;

export const cachedPokemon = unstable_cache(getPokemon, ['pokemon-1'], { revalidate: MONTH });
export const cachedSpecies = unstable_cache(getPokemonSpecies, ['pokemon-species-1'], { revalidate: MONTH });
const cachedEvolution = unstable_cache(getEvolutionChain, ['evolution-chain-1'], { revalidate: MONTH });

/** Готовая страница живёт столько, сколько самый недолгий кэш внутри неё: здесь минуту */
const keepForMinute = unstable_cache(async () => true, ['pokemon-failed'], { revalidate: 60 });

/**
 * PokeAPI не ответил: браузер загрузит данные сам, но страницу без них нельзя хранить месяц
 */
async function forgetIfFailed(queryClient: QueryClient) {
  const failed = queryClient.getQueryCache().getAll().filter((query) => query.state.status !== 'success');
  if (failed.length === 0) return;
  console.error('PokeAPI did not answer:', failed.map((query) => query.queryKey.join('/')).join(', '), failed[0].state.error);
  await keepForMinute();
}

interface PokemonPage {
  pokemon: PokemonSummary[];
  nextOffset: number | null;
}

export async function prefetchPokemonList(queryClient: QueryClient) {
  await queryClient.prefetchInfiniteQuery({
    queryKey: ['pokemon-list'],
    queryFn: async ({ pageParam = 0 }) => {
      const listResponse = await getPokemonList(POKEMON_PER_PAGE, pageParam);

      // Fetch details for each Pokemon in parallel with batching
      const pokemonDetails = await Promise.all(
        listResponse.results.map((item) => getPokemonSummary(item.name))
      );

      return {
        pokemon: pokemonDetails,
        nextOffset: listResponse.next ? pageParam + POKEMON_PER_PAGE : null,
      } as PokemonPage;
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage: PokemonPage) => lastPage.nextOffset,
    pages: 1, // Only prefetch first page
  });

  await forgetIfFailed(queryClient);
}

export async function prefetchPokemonDetail(queryClient: QueryClient, id: string | number) {
  // Prefetch pokemon data, species, and evolution chain in parallel
  const pokemonPromise = queryClient.prefetchQuery({
    queryKey: ['pokemon', id],
    queryFn: () => cachedPokemon(id),
  });

  const speciesPromise = queryClient.prefetchQuery({
    queryKey: ['pokemon-species', id],
    queryFn: async () => {
      const species = await cachedSpecies(id);

      // Also prefetch evolution chain
      const evolutionId = species.evolution_chain
        ? extractEvolutionChainId(species.evolution_chain.url)
        : 0;
      if (evolutionId) {
        await queryClient.prefetchQuery({
          queryKey: ['evolution-chain', evolutionId],
          queryFn: () => cachedEvolution(evolutionId),
        });
      }

      return species;
    },
  });

  await Promise.all([pokemonPromise, speciesPromise]);
  await forgetIfFailed(queryClient);
}
