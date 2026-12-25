'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** Marks the block with `data-shown` once it scrolls into view. The movement itself is up to the styles */
export function Reveal({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    // A fast scroll delivers several records at once, the first one may be stale
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      setShown(true);
      observer.disconnect();
    });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-shown={shown || undefined} className={className}>
      {children}
    </div>
  );
}
