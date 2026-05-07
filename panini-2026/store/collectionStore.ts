'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CollectionStore {
  owned: string[];
  toggleOwned: (id: string) => void;
  markAll: (ids: string[]) => void;
  resetAll: () => void;
}

export const useCollectionStore = create<CollectionStore>()(
  persist(
    (set, get) => ({
      owned: [],
      toggleOwned: (id) => {
        const { owned } = get();
        set({
          owned: owned.includes(id)
            ? owned.filter(x => x !== id)
            : [...owned, id],
        });
      },
      markAll: (ids) => {
        const { owned } = get();
        const merged = Array.from(new Set([...owned, ...ids]));
        set({ owned: merged });
      },
      resetAll: () => set({ owned: [] }),
    }),
    { name: 'panini-2026' }
  )
);
