import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/** artwork — рисунки, home — 3D-модели */
export type ImageStyle = 'artwork' | 'home';

interface ImageStyleState {
  style: ImageStyle;
  setStyle: (style: ImageStyle) => void;
}

export const useImageStyleStore = create<ImageStyleState>()(
  persist(
    (set) => ({
      style: 'artwork',
      setStyle: (style) => set({ style }),
    }),
    { name: 'image-style' }
  )
);
