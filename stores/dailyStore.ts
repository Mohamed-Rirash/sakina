import { create } from 'zustand';
import type { Ayah } from '@/types';
import { fetchAyahByNumber } from '@/lib/quranApi';
import { getDailyAyahNumber, getTodayKey } from '@/lib/dailySeed';
import { readFromStorage, writeToStorage } from '@/lib/asyncStorage';

type DailyState = {
  ayah: Ayah | null;
  loading: boolean;
  error: string | null;
  setError: (error: string | null) => void;
  loadDaily: () => Promise<void>;
};

export const useDailyStore = create<DailyState>((set) => ({
  ayah: null,
  loading: false,
  error: null,
  setError: (error) => set({ error }),
  loadDaily: async () => {
    set({ loading: true, error: null });
    try {
      const key = `daily_ayah_${getTodayKey()}`;
      const cached = await readFromStorage<Ayah>(key);
      if (cached) {
        set({ ayah: cached, loading: false });
        return;
      }
      const globalNumber = getDailyAyahNumber();
      const ayah = await fetchAyahByNumber(globalNumber);
      await writeToStorage(key, ayah);
      set({ ayah, loading: false });
    } catch {
      set({
        error: 'Could not load today\'s verse. Check your connection and try again.',
        loading: false,
      });
    }
  },
}));
