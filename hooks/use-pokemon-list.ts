'use client';

import { useInfiniteQuery } from '@tanstack/react-query';
import { getPokemonList, getPokemonSummary } from '@/lib/api/pokeapi';
import type { PokemonSummary } from '@/lib/types/pokemon';

const POKEMON_PER_PAGE = 24;

interface UsePokemonListResult {
  pokemon: PokemonSummary[];
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  hasNextPage: boolean;
  fetchNextPage: () => void;
  isFetchingNextPage: boolean;
}

export function usePokemonList(): UsePokemonListResult {
  const {
    data,
    isLoading,
    isError,
    error,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['pokemon-list'],
    queryFn: async ({ pageParam = 0 }) => {
      // Получаем список
      const listResponse = await getPokemonList(POKEMON_PER_PAGE, pageParam);

      // Загружаем детали каждого покемона
      const pokemonDetails = await Promise.all(
        listResponse.results.map((item) => getPokemonSummary(item.name))
      );

      return {
        pokemon: pokemonDetails,
        nextOffset: listResponse.next ? pageParam + POKEMON_PER_PAGE : null,
      };
    },
    getNextPageParam: (lastPage) => lastPage.nextOffset,
    initialPageParam: 0,
    staleTime: Infinity, // первая страница приходит в HTML, перезапрашивать её незачем
  });

  // Собираем всех покемонов из всех страниц
  const pokemon = data?.pages.flatMap((page) => page.pokemon) ?? [];

  return {
    pokemon,
    isLoading,
    isError,
    error: error as Error | null,
    hasNextPage: !!hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  };
}
