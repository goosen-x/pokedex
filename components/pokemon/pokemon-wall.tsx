'use client';

import { useEffect, useMemo, useState } from 'react';
import Image, { getImageProps } from 'next/image';
import { InfiniteGrid } from '@/components/ui/infinite-grid';
import { formatPokemonName, getPokemonImageUrl } from '@/lib/api/pokeapi';
import { itemAt, rowShift } from '@/lib/infinite-pan';
import { cn } from '@/lib/utils';
import { useImageStyleStore, type ImageStyle } from '@/stores/image-style-store';

const artwork = (id: number, style: ImageStyle) => ({
  src: getPokemonImageUrl(id, style),
  alt: '',
  width: 512,
  height: 512,
  // 76% of the cell of InfiniteGrid: clamp(7rem, 16cqi, 13rem)
  sizes: '(min-width: 1300px) 158px, (min-width: 700px) 12.2vw, 85px',
});

/** The server lets one visitor make 30 requests per second, so the wall asks for 25 pictures at most. */
const PACE_MS = 40;
/** Behind the hero it leaves more room for the rest of the page. */
const BACKDROP_PACE_MS = 60;
const RETRIES = 3;

interface Job {
  run: () => void;
  pause: number;
}

const requested = new Set<string>();
const visible: Job[] = [];
const ahead: Job[] = [];
let running = false;

function runNext() {
  const job = visible.shift() ?? ahead.shift();
  running = Boolean(job);
  if (!job) return;
  job.run();
  setTimeout(runNext, job.pause);
}

/** The page itself goes first. */
function start() {
  if (document.readyState === 'complete') setTimeout(runNext, 0);
  else window.addEventListener('load', runNext, { once: true });
}

/** Returns a function that takes the job back, for Pokemon that left the screen before their turn. */
function enqueue(queue: Job[], job: Job) {
  queue.push(job);
  if (!running) {
    running = true;
    start();
  }
  return () => {
    const index = queue.indexOf(job);
    if (index >= 0) queue.splice(index, 1);
  };
}

/** Load the pictures around a visible one, so they are ready before the wall gets there. */
function preloadAround(index: number, count: number, shift: number, style: ImageStyle) {
  for (const [column, row] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const id = itemAt(index + column, row, count, shift) + 1;
    const { props } = getImageProps(artwork(id, style));
    if (requested.has(props.src)) continue;
    requested.add(props.src);
    enqueue(ahead, {
      pause: PACE_MS,
      run: () => {
        const image = new window.Image();
        image.sizes = props.sizes ?? '';
        image.srcset = props.srcSet ?? '';
        image.src = props.src;
      },
    });
  }
}

interface ArtworkProps {
  id: number;
  style: ImageStyle;
  pause: number;
  /** Already in the HTML: the browser loads it together with the page, before any script */
  first?: boolean;
  onReady?: () => void;
}

function Artwork({ id, style, pause, first = false, onReady }: ArtworkProps) {
  const key = getImageProps(artwork(id, style)).props.src;
  // A picture that was asked for before comes from the browser cache and does not wait
  const [started, setStarted] = useState(() => first || requested.has(key));
  const [loaded, setLoaded] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (started) return;
    return enqueue(visible, {
      pause,
      run: () => {
        requested.add(key);
        setStarted(true);
      },
    });
  }, [key, started, pause]);

  if (!started) return null;

  return (
    <Image
      key={attempt}
      {...artwork(id, style)}
      alt=""
      {...(first ? { priority: true } : { loading: 'eager' })}
      onLoad={() => {
        setLoaded(true);
        onReady?.();
      }}
      onError={() => {
        if (attempt < RETRIES) {
          setTimeout(() => setAttempt(attempt + 1), 1500 * (attempt + 1));
        }
      }}
      data-loaded={first || loaded || undefined}
      className="scale-75 opacity-0 transition-[opacity,scale] duration-500 ease-out data-loaded:scale-100 data-loaded:opacity-100 motion-reduce:transition-none"
    />
  );
}

/** Without names the pictures are a decoration and need no label. */
function useWallItems(count: number, names?: string[]) {
  const style = useImageStyleStore((state) => state.style);

  return useMemo(() => {
    const shift = rowShift(count);
    // Nine cells in the middle are visible on any screen
    const middle = new Set(
      names && [-1, 0, 1].flatMap((row) => [-1, 0, 1].map((column) => itemAt(column, row, count, shift)))
    );
    return Array.from({ length: count }, (_, index) => ({
      id: String(index + 1),
      label: names ? formatPokemonName(names[index]) : '',
      href: `/pokemon/${index + 1}`,
      content: (
        <Artwork
          key={style}
          id={index + 1}
          style={style}
          pause={names ? PACE_MS : BACKDROP_PACE_MS}
          first={middle.has(index)}
          onReady={names && (() => preloadAround(index, count, shift, style))}
        />
      ),
    }));
  }, [count, names, style]);
}

export function PokemonWall({ names }: { names: string[] }) {
  return (
    <InfiniteGrid
      items={useWallItems(names.length, names)}
      wheel
      remember="pokemon-wall"
      label="Pokemon wall"
      className="h-[calc(100svh-4rem)] max-h-none rounded-none bg-background"
    />
  );
}

/** The first generation slowly floating behind a hero. On a phone only a sideways drag moves it, the page scrolls as usual. */
export function PokemonBackdrop({ className }: { className?: string }) {
  return (
    <InfiniteGrid
      items={useWallItems(151)}
      drift={16}
      decorative
      className={cn('h-full max-h-none touch-pan-y rounded-none bg-background', className)}
    />
  );
}
