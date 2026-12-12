import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * Favori plaklar. zustand'ın persist ara katmanı listeyi tarayıcının
 * LocalStorage'ında "unutulmazlar:favorites" anahtarıyla saklar; sayfa
 * yenilense ya da tarayıcı kapansa da favoriler kaybolmaz.
 */
type Favorites = {
  slugs: string[];
  toggle: (slug: string) => void;
  has: (slug: string) => boolean;
  clear: () => void;
};

export const useFavorites = create<Favorites>()(
  persist(
    (set, get) => ({
      slugs: [],
      toggle: (slug) =>
        set((s) => ({ slugs: s.slugs.includes(slug) ? s.slugs.filter((x) => x !== slug) : [...s.slugs, slug] })),
      has: (slug) => get().slugs.includes(slug),
      clear: () => set({ slugs: [] }),
    }),
    { name: "unutulmazlar:favorites", partialize: (s) => ({ slugs: s.slugs }) },
  ),
);
