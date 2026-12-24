'use client';

import Image, { type ImageProps } from 'next/image';
import { getPokemonImageUrl } from '@/lib/api/pokeapi';
import { useImageStyleStore } from '@/stores/image-style-store';

type PokemonImageProps = Omit<ImageProps, 'src'> & { pokemonId: number };

/** Pokemon picture in the style chosen in the header: artwork or 3D */
export function PokemonImage({ pokemonId, alt, ...props }: PokemonImageProps) {
  const style = useImageStyleStore((state) => state.style);

  return <Image {...props} src={getPokemonImageUrl(pokemonId, style)} alt={alt} />;
}
