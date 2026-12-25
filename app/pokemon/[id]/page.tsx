import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { Header } from '@/components/shared/header';
import { PokemonDetail } from '@/components/pokemon/pokemon-detail';
import { getQueryClient } from '@/lib/query-client';
import { pokemonMetadata } from '@/lib/pokemon-metadata';
import { cachedPokemon, cachedSpecies, prefetchPokemonDetail } from '@/lib/prefetch-pokemon';

interface PokemonPageProps {
  params: Promise<{ id: string }>;
}

/** The page is rendered once, on the first visit, and then served ready for a month: the data never changes. */
export const revalidate = 2592000;

export function generateStaticParams(): { id: string }[] {
  return [];
}

/** The API answered that there is no such Pokemon. Any other failure is temporary. */
const isMissing = (error: unknown) => (error as { cause?: unknown } | null)?.cause === 404;

export async function generateMetadata({ params }: PokemonPageProps): Promise<Metadata> {
  const { id } = await params;
  const [pokemon, species] = await Promise.allSettled([cachedPokemon(id), cachedSpecies(id)]);

  if (pokemon.status === 'rejected') {
    // Either a wrong address, which the page answers with 404, or the API is down for a while
    return {};
  }

  return pokemonMetadata(pokemon.value, species.status === 'fulfilled' ? species.value : null);
}

export default async function PokemonPage({ params }: PokemonPageProps) {
  const { id } = await params;
  const error = await cachedPokemon(id).then(() => null, (reason) => reason);
  if (isMissing(error)) notFound();
  const queryClient = getQueryClient();

  // Prefetch Pokemon detail data on server
  await prefetchPokemonDetail(queryClient, id);

  return (
    <>
      <Header />
      <HydrationBoundary state={dehydrate(queryClient)}>
        <PokemonDetail id={id} />
      </HydrationBoundary>
    </>
  );
}
