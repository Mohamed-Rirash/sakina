# Architecture

## Stack

| Layer | Tool | Purpose |
|---|---|---|
| Framework | Expo (managed workflow) + Expo Router v3 | App shell, file-based routing, server routes |
| Styling | NativeWind v4 | Tailwind CSS syntax for React Native |
| State | Zustand | Per-feature stores (daily, saved, verse) |
| Persistence | AsyncStorage | Local-only data — no cloud |
| AI | Gemini 2.5 Flash Lite (REST) | Verse selection from mood text — server-side only |
| Quran text | api.alquran.cloud | Arabic text + English translation |
| Tafseer | spa5k CDN (jsdelivr) | English and Arabic tafseer |
| Language | TypeScript strict | Throughout |

---

## Folder Structure

```
sakina/
├── app/
│   ├── _layout.tsx                 → Root: fonts, splash, store init, tab navigator
│   ├── (tabs)/
│   │   ├── _layout.tsx             → Tab bar config — 3 tabs
│   │   ├── index.tsx               → Home — Ayah of the Day
│   │   ├── verse.tsx               → Mood-to-Verse
│   │   └── saved.tsx               → Saved Ayahs
│   ├── daily-ayah.tsx              → Modal: daily ayah full detail
│   ├── saved-detail.tsx            → Modal: saved ayah full detail
│   └── api/
│       └── verse+api.ts            → POST — Gemini verse selection
├── components/
│   ├── AyahCard.tsx                → Arabic + translation display
│   ├── TafseerPanel.tsx            → Expandable tafseer section
│   ├── DailyCard.tsx               → Home screen card with gold shimmer
│   ├── VerseActions.tsx            → Save + Share action buttons
│   ├── MoodInput.tsx               → Mood text input + submit button
│   ├── SavedList.tsx               → Sorted list of saved ayahs
│   ├── SavedItem.tsx               → Single row with swipe-to-delete
│   └── EmptyState.tsx              → Empty state placeholder
├── stores/
│   ├── dailyStore.ts               → Zustand: daily ayah state
│   ├── savedStore.ts               → Zustand: saved ayahs state
│   └── verseStore.ts               → Zustand: mood-to-verse state
├── lib/
│   ├── quranApi.ts                 → api.alquran.cloud fetch functions
│   ├── tafseerApi.ts               → spa5k CDN fetch functions
│   ├── dailySeed.ts                → Daily seed computation + date helpers
│   └── asyncStorage.ts             → Typed AsyncStorage wrappers
├── data/
│   └── verse-pool.json             → 150 curated ayat mapped to 16 themes
├── types/
│   └── index.ts                    → All TypeScript types
├── assets/
│   └── fonts/
│       ├── Amiri-Regular.ttf
│       ├── Amiri-Bold.ttf
│       ├── Inter-Regular.ttf
│       └── Inter-Medium.ttf
├── global.css                      → @tailwind directives (NativeWind v4)
├── tailwind.config.js              → Token definitions — colors, fonts
├── app.config.js                   → Expo config (plugins, name, etc.)
└── metro.config.js                 → NativeWind Metro preset
```

---

## TypeScript Types

```typescript
// types/index.ts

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
  id: string;          // "${surah}:${ayah}" — never a UUID
  surah: number;
  ayah: number;
  arabic: string;
  translation: string;
  surahName: string;
  savedAt: number;     // Date.now()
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

export type TafseerLanguage = 'en' | 'ar';

export type SortOrder = 'newest' | 'oldest' | 'surah';
```

---

## Zustand Stores

```typescript
// stores/dailyStore.ts
type DailyState = {
  ayah: Ayah | null;
  loading: boolean;
  error: string | null;
  setError: (error: string | null) => void;
  loadDaily: () => Promise<void>;
};

// stores/savedStore.ts
type SavedState = {
  saved: SavedAyah[];
  isSaved: (id: string) => boolean;
  toggleSave: (ayah: Ayah) => void;
  loadSaved: () => Promise<void>;
};

// stores/verseStore.ts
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
```

---

## AsyncStorage Keys

| Key | Contents |
|---|---|
| `daily_ayah_{YYYY-MM-DD}` | Serialized `Ayah` object for that date |
| `saved_ayahs` | Serialized `SavedAyah[]` array |
| `tafseer_language` | `'en'` or `'ar'` |

---

## Gemini Route

```typescript
// app/api/verse+api.ts

import versePool from '../../data/verse-pool.json';
import type { VersePool } from '../../types';

function buildPrompt(moodText: string, pool: VersePool): string {
  const themeMap = Object.fromEntries(
    Object.entries(pool).map(([theme, verses]) => [
      theme,
      verses.map(v => `${v.surah}:${v.ayah}`),
    ])
  );

  return `You are a compassionate Islamic scholar. A person shares their feelings and you select the most appropriate Quranic verse for them.

Available themes and verses (surah:ayah format):
${JSON.stringify(themeMap, null, 2)}

The person writes: "${moodText}"

Analyze their emotional state and select the single most resonant verse from the provided pool. Match the emotional need, not just keywords.

Return ONLY valid JSON (no markdown, no explanation):
{
  "surah": <integer>,
  "ayah": <integer>,
  "theme": "<theme name from the list above>",
  "confidence": "high" | "medium" | "low"
}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const mood: string = body.mood;

    if (!mood || mood.trim().length === 0) {
      return Response.json({ error: 'Mood text required' }, { status: 400 });
    }

    const prompt = buildPrompt(mood, versePool as VersePool);

    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.4,
            responseMimeType: 'application/json',
          },
        }),
      }
    );

    if (geminiResponse.status === 429) {
      return Response.json(
        { error: 'Too many requests. Please wait a moment and try again.' },
        { status: 429 }
      );
    }

    if (!geminiResponse.ok) {
      return Response.json({ error: 'Failed to reach AI service' }, { status: 502 });
    }

    const data = await geminiResponse.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    const parsed: MoodVerseResponse = JSON.parse(text);

    // Validate response is from the pool
    const themeVerses = (versePool as VersePool)[parsed.theme];
    const isValid = themeVerses?.some(
      v => v.surah === parsed.surah && v.ayah === parsed.ayah
    );

    if (!isValid) {
      const fallbackPool =
        themeVerses ?? (versePool as VersePool)[Object.keys(versePool)[0]];
      const fallback = fallbackPool[Math.floor(Math.random() * fallbackPool.length)];
      return Response.json({
        surah: fallback.surah,
        ayah: fallback.ayah,
        theme: parsed.theme ?? 'guidance',
        confidence: 'low' as const,
      });
    }

    return Response.json(parsed);
  } catch {
    return Response.json({ error: 'Something went wrong' }, { status: 500 });
  }
}
```

---

## Daily Seed Computation

```typescript
// lib/dailySeed.ts

export function getDailyAyahNumber(): number {
  const now = new Date();
  const year = now.getFullYear();
  const start = new Date(year, 0, 0);
  const diff = now.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  return ((year * 366) + dayOfYear) % 6236 + 1;
}

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
```

---

## Quran API Client

```typescript
// lib/quranApi.ts

import type { Ayah } from '../types';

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
  sajda: boolean | object;
};

export async function fetchAyah(surah: number, ayah: number): Promise<Ayah> {
  const res = await fetch(
    `https://api.alquran.cloud/v1/ayah/${surah}:${ayah}/editions/quran-uthmani,en.asad`
  );
  if (!res.ok) throw new Error(`Quran API error: ${res.status}`);
  const json: { data: AlquranAyah[] } = await res.json();
  return mapAyah(json.data);
}

export async function fetchAyahByNumber(globalNumber: number): Promise<Ayah> {
  const res = await fetch(
    `https://api.alquran.cloud/v1/ayah/${globalNumber}/editions/quran-uthmani,en.asad`
  );
  if (!res.ok) throw new Error(`Quran API error: ${res.status}`);
  const json: { data: AlquranAyah[] } = await res.json();
  return mapAyah(json.data);
}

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
```

---

## Modal Layout Pattern

Every modal that has action buttons at the bottom must use this exact layout. React Native scroll views do not pin children to the bottom — the fixed bar must be outside the scroll view.

```tsx
// Correct modal layout
<View className="flex-1 bg-elevated">
  <ScrollView className="flex-1">
    {/* all scrollable content */}
  </ScrollView>
  <View className="border-t border-border px-4 py-3">
    <VerseActions ayah={ayah} />
  </View>
</View>
```

---

## Invariants

Rules the codebase must never violate:

- Gemini is called server-side only — never from a client component or store
- `process.env.GEMINI_API_KEY` never referenced in any file under `app/(tabs)/`, `components/`, `stores/`, or `lib/`
- Every AsyncStorage read and write is wrapped in try/catch
- Save is always optimistic — Zustand store updates first, AsyncStorage write fires in the background
- `SavedAyah.id` is always `"${surah}:${ayah}"` — never a UUID or any other format
- Arabic text always uses `font-arabic` and `text-right` — never Latin font on Arabic text
- TafseerPanel animates `maxHeight` — never `height` directly (React Native cannot animate `height: 'auto'`)
- `loadDaily()` and `loadSaved()` are called in `_layout.tsx` — never in screen components
- `SplashScreen.preventAutoHideAsync()` is called before any store initialization in `_layout.tsx`
- Gemini response is always validated against `verse-pool.json` before use — fall back to random from the detected theme if invalid
- All Quran API and tafseer API errors are caught and converted to user-facing messages — never crash silently
- Token names in `tailwind.config.js` must NOT include the utility prefix (e.g. `"deep"` not `"bg-deep"`)
