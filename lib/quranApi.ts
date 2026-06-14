import type { Ayah } from '@/types';

type AlquranAyah = {
  numberInSurah: number;
  text: string;
  surah: {
    number: number;
    name: string;
    englishName: string;
  };
  juz: number;
  page: number;
  sajda: boolean | { id: number; recommended: boolean; obligatory: boolean };
};

function mapAyah(data: AlquranAyah[]): Ayah {
  const arabic = data[0];
  const english = data[1];
  return {
    surah: arabic.surah.number,
    ayah: arabic.numberInSurah,
    arabic: arabic.text,
    translation: english.text,
    surahName: arabic.surah.englishName,
    surahNameArabic: arabic.surah.name,
    juz: arabic.juz,
    page: arabic.page,
    sajda: !!arabic.sajda,
  };
}

export async function fetchAyah(surah: number, ayah: number): Promise<Ayah> {
  const res = await fetch(
    `https://api.alquran.cloud/v1/ayah/${surah}:${ayah}/editions/quran-uthmani,en.asad`
  );
  if (!res.ok) throw new Error(`Quran API error: ${res.status}`);
  const json = await res.json() as { data: AlquranAyah[] };
  return mapAyah(json.data);
}

export async function fetchAyahByNumber(globalNumber: number): Promise<Ayah> {
  const res = await fetch(
    `https://api.alquran.cloud/v1/ayah/${globalNumber}/editions/quran-uthmani,en.asad`
  );
  if (!res.ok) throw new Error(`Quran API error: ${res.status}`);
  const json = await res.json() as { data: AlquranAyah[] };
  return mapAyah(json.data);
}
