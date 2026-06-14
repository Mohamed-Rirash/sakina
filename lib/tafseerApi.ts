const BASE = 'https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir';

export type TafseerSource = {
  id: string;
  label: string;
  path: string;
  isRtl: boolean;
};

export const TAFSEER_SOURCES: TafseerSource[] = [
  { id: 'ibn-kathir-en', label: 'Ibn Kathir',  path: 'en-tafisr-ibn-kathir',   isRtl: false },
  { id: 'mukhtasar-en',  label: 'Al-Mukhtasar', path: 'en-tafsir-al-mukhtasar', isRtl: false },
  { id: 'muyassar-ar',   label: 'المُيَسَّر',   path: 'ar-tafsir-muyassar',      isRtl: true  },
  { id: 'saadi-ar',      label: 'السعدي',       path: 'ar-tafsir-as-saadi',      isRtl: true  },
  { id: 'ibn-kathir-ar', label: 'ابن كثير',      path: 'ar-tafsir-ibn-kathir',    isRtl: true  },
];

export const DEFAULT_SOURCE_ID = 'ibn-kathir-en';

export async function fetchTafseer(
  surah: number,
  ayah: number,
  sourcePath: string
): Promise<string | null> {
  try {
    const res = await fetch(`${BASE}/${sourcePath}/${surah}/${ayah}.json`);
    if (!res.ok) return null;
    const data = await res.json() as { text?: string };
    return data.text ?? null;
  } catch {
    return null;
  }
}
