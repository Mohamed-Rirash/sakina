import { create } from 'zustand';
import { readFromStorage, writeToStorage } from '@/lib/asyncStorage';
import { DEFAULT_SOURCE_ID, TAFSEER_SOURCES } from '@/lib/tafseerApi';

type SettingsStore = {
  tafseerSourceId: string;
  setTafseerSourceId: (id: string) => void;
  loadSettings: () => Promise<void>;
};

export const useSettingsStore = create<SettingsStore>((set) => ({
  tafseerSourceId: DEFAULT_SOURCE_ID,
  setTafseerSourceId: (id) => {
    set({ tafseerSourceId: id });
    writeToStorage('tafseer_source', id);
  },
  loadSettings: async () => {
    const id = await readFromStorage<string>('tafseer_source');
    if (id && TAFSEER_SOURCES.some((s) => s.id === id)) {
      set({ tafseerSourceId: id });
    }
  },
}));
