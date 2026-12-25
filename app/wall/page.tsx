import { Header } from '@/components/shared/header';
import { PokemonWall } from '@/components/pokemon/pokemon-wall';
import { getSpeciesNames } from '@/lib/api/pokeapi';
import { TOTAL_POKEMON } from '@/lib/constants/generations';

export const metadata = {
  alternates: { canonical: '/wall' },
  title: 'Pokedex | Pokemon Wall',
  description: 'Drag an endless wall of all 1025 Pokemon in any direction and open the one you like.',
};

export const revalidate = 86400;

export default async function WallPage() {
  const names = await getSpeciesNames(TOTAL_POKEMON);

  return (
    <>
      <Header />
      <main>
        <h1 className="sr-only">Pokemon Wall</h1>
        <PokemonWall names={names} />
      </main>
    </>
  );
}
