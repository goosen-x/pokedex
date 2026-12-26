'use client';

import { cn } from '@/lib/utils';
import { useImageStyleStore, type ImageStyle } from '@/stores/image-style-store';

const options: { value: ImageStyle; label: string; name: string }[] = [
  { value: 'artwork', label: '2D', name: '2D: show Pokemon as artwork' },
  { value: 'home', label: '3D', name: '3D: show Pokemon as models' },
];

export function ImageStyleToggle({ className }: { className?: string }) {
  const { style, setStyle } = useImageStyleStore();

  return (
    <div
      role="group"
      aria-label="Picture style"
      className={cn('flex rounded-full border bg-muted/50 p-0.5', className)}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-label={option.name}
          aria-pressed={style === option.value}
          onClick={() => setStyle(option.value)}
          className="h-8 min-w-10 cursor-pointer rounded-full px-3 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
