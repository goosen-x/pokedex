'use client';

import { useState } from 'react';
import Image, { type ImageProps } from 'next/image';
import { getPokemonImageUrl } from '@/lib/api/pokeapi';
import { useImageStyleStore } from '@/stores/image-style-store';

const RETRIES = 3;

type PokemonImageProps = Omit<ImageProps, 'src'> & { pokemonId: number };

/** Pokemon picture in the style chosen in the header: artwork or 3D. A failed picture is asked for again. */
export function PokemonImage({ pokemonId, alt, ...props }: PokemonImageProps) {
  const style = useImageStyleStore((state) => state.style);

  const [attempt, setAttempt] = useState(0);

  return (
    <Image
      key={attempt}
      {...props}
      src={getPokemonImageUrl(pokemonId, style)}
      alt={alt}
      onError={() => {
        if (attempt < RETRIES) {
          setTimeout(() => setAttempt(attempt + 1), 1500 * (attempt + 1));
        }
      }}
    />
  );
}
