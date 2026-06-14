export type Ayah = {
  surah: number;
  ayah: number;
  arabic: string;
  translation: string;
  surahName: string;
  surahNameArabic: string;
  juz: number;
  page: number;
  sajda: boolean;
};

export type TafseerData = {
  en: string | null;
  ar: string | null;
};

export type SavedAyah = {
  id: string;       // "${surah}:${ayah}" — never a UUID
  surah: number;
  ayah: number;
  arabic: string;
  translation: string;
  surahName: string;
  savedAt: number;  // Date.now()
};

export type VersePoolEntry = {
  surah: number;
  ayah: number;
};

export type VersePool = {
  [theme: string]: VersePoolEntry[];
};

export type MoodVerseResponse = {
  surah: number;
  ayah: number;
  theme: string;
  confidence: 'high' | 'medium' | 'low';
};

export type SortOrder = 'newest' | 'oldest' | 'surah';
