'use client';

import { useState, type ComponentProps } from 'react';
import Link from 'next/link';

/**
 * Link for grids of cards. A plain link loads its page as soon as it scrolls into view,
 * so a grid would ask the server for dozens of pages at once. This one waits for a pointer, a finger or the focus.
 */
export function HoverLink(props: Omit<ComponentProps<typeof Link>, 'prefetch'>) {
  const [wanted, setWanted] = useState(false);
  const want = () => setWanted(true);

  return (
    <Link
      {...props}
      prefetch={wanted ? null : false}
      onPointerEnter={want}
      onTouchStart={want}
      onFocus={want}
    />
  );
}
