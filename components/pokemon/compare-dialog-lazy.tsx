'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useCompareStore } from '@/stores/compare-store';

const load = () => import('./compare-dialog').then((m) => m.CompareDialog);
const CompareDialog = dynamic(load, { ssr: false });

/**
 * The header is on every page, and the dialog brings the charts and the drawer with it (125 KB).
 * Its code is loaded after the first Pokemon is added to the comparison, so it is ready by the time of opening.
 */
export function CompareDialogLazy() {
  const isOpen = useCompareStore((state) => state.isOpen);
  const hasPokemon = useCompareStore((state) => Boolean(state.pokemon1 || state.pokemon2));
  const [wasOpen, setWasOpen] = useState(false);
  if (isOpen && !wasOpen) setWasOpen(true);

  useEffect(() => {
    if (hasPokemon) void load();
  }, [hasPokemon]);

  return wasOpen ? <CompareDialog /> : null;
}
