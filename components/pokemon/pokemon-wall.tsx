'use client';

import { useEffect, useMemo, useState } from 'react';
import Image, { getImageProps } from 'next/image';
import { InfiniteGrid } from '@/components/ui/infinite-grid';
import { formatPokemonName, getPokemonImageUrl } from '@/lib/api/pokeapi';
import { itemAt, rowShift } from '@/lib/infinite-pan';

const artwork = (id: number) => ({
  src: getPokemonImageUrl(id, 'home'),
  alt: '',
  width: 512,
  height: 512,
  sizes: '(min-width: 50rem) 13vw, 90px',
});

/** Pokemon that fly past during a sharp flick leave the screen before this and are not requested. */
const SETTLE_MS = 120;

const requested = new Set<number>();

/** Load the pictures around a visible one, so they are ready before the wall gets there. */
function preloadAround(index: number, count: number, shift: number) {
  for (const [column, row] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const id = itemAt(index + column, row, count, shift) + 1;
    if (requested.has(id)) continue;
    requested.add(id);
    const { props } = getImageProps(artwork(id));
    const image = new window.Image();
    image.sizes = props.sizes ?? '';
    image.srcset = props.srcSet ?? '';
    image.src = props.src;
  }
}

function Artwork({ id, onReady }: { id: number; onReady: () => void }) {
  const [settled, setSettled] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSettled(true), SETTLE_MS);
    return () => clearTimeout(timer);
  }, []);

  function show() {
    if (loaded) return;
    setLoaded(true);
    onReady();
  }

  if (!settled) return null;

  return (
    <Image
      {...artwork(id)}
      alt=""
      loading="eager"
      onLoad={show}
      data-loaded={loaded || undefined}
      className="scale-75 opacity-0 transition-[opacity,scale] duration-500 ease-out data-loaded:scale-100 data-loaded:opacity-100 motion-reduce:transition-none"
    />
  );
}

export function PokemonWall({ names }: { names: string[] }) {
  const items = useMemo(() => {
    const shift = rowShift(names.length);
    return names.map((name, index) => ({
      id: String(index + 1),
      label: formatPokemonName(name),
      href: `/pokemon/${index + 1}`,
      content: (
        <Artwork
          id={index + 1}
          onReady={() => preloadAround(index, names.length, shift)}
        />
      ),
    }));
  }, [names]);

  return (
    <InfiniteGrid
      items={items}
      wheel
      label="Pokemon wall"
      className="h-[calc(100svh-4rem)] max-h-none rounded-none bg-background"
    />
  );
}
