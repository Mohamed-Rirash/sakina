import { create } from 'zustand';
import type { Ayah, SavedAyah } from '@/types';
import { readFromStorage, writeToStorage } from '@/lib/asyncStorage';

const STORAGE_KEY = 'saved_ayahs';

type SavedState = {
  saved: SavedAyah[];
  isSaved: (id: string) => boolean;
  toggleSave: (ayah: Ayah) => void;
  remove: (id: string) => void;
  loadSaved: () => Promise<void>;
};

export const useSavedStore = create<SavedState>((set, get) => ({
  saved: [],

  isSaved: (id) => get().saved.some((s) => s.id === id),

  toggleSave: (ayah) => {
    const id = `${ayah.surah}:${ayah.ayah}`;
    const { saved } = get();
    const alreadySaved = saved.some((s) => s.id === id);

    const next: SavedAyah[] = alreadySaved
      ? saved.filter((s) => s.id !== id)
      : [
          {
            id,
            surah: ayah.surah,
            ayah: ayah.ayah,
            arabic: ayah.arabic,
            translation: ayah.translation,
            surahName: ayah.surahName,
            savedAt: Date.now(),
          },
          ...saved,
        ];

    // Optimistic — store first, AsyncStorage in background
    set({ saved: next });
    writeToStorage(STORAGE_KEY, next);
  },

  remove: (id) => {
    const next = get().saved.filter((s) => s.id !== id);
    set({ saved: next });
    writeToStorage(STORAGE_KEY, next);
  },

  loadSaved: async () => {
    const saved = await readFromStorage<SavedAyah[]>(STORAGE_KEY);
    if (saved) set({ saved });
  },
}));
