import { create } from 'zustand';
import type { Ayah } from '@/types';
import { fetchAyah } from '@/lib/quranApi';
import { getApiUrl } from '@/lib/api';

type VerseState = {
  mood: string;
  result: Ayah | null;
  theme: string | null;
  loading: boolean;
  error: string | null;
  setMood: (mood: string) => void;
  fetchVerse: () => Promise<void>;
  reset: () => void;
};

export const useVerseStore = create<VerseState>((set, get) => ({
  mood: '',
  result: null,
  theme: null,
  loading: false,
  error: null,

  setMood: (mood) => set({ mood }),

  fetchVerse: async () => {
    const { mood } = get();
    if (!mood.trim()) return;

    set({ loading: true, error: null, result: null, theme: null });

    try {
      const res = await fetch(getApiUrl('/api/verse'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mood: mood.trim() }),
      });

      const data = await res.json() as {
        surah?: number;
        ayah?: number;
        theme?: string;
        error?: string;
      };

      if (res.status === 429) {
        set({
          error: "You've sent a lot of requests. Please wait a moment and try again.",
          loading: false,
        });
        return;
      }

      if (!res.ok || !data.surah || !data.ayah) {
        set({
          error: data.error ?? 'Something went wrong. Please try again.',
          loading: false,
        });
        return;
      }

      const ayah = await fetchAyah(data.surah, data.ayah);
      set({ result: ayah, theme: data.theme ?? null, loading: false });
    } catch (e) {
      set({
        error: `Network error: ${e instanceof Error ? e.message : String(e)}`,
        loading: false,
      });
    }
  },

  reset: () => set({ mood: '', result: null, theme: null, error: null, loading: false }),
}));
