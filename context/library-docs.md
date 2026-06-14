# Library Docs

Project-specific usage patterns for every library in Sakina. Read the relevant section before implementing any feature that touches these libraries.

---

## NativeWind v4

### Setup (Critical — must be exact)

NativeWind v4 requires four setup steps. Missing any one of them causes silent failure (no styles applied, no error).

**1. Install:**
```bash
npx expo install nativewind tailwindcss react-native-reanimated react-native-safe-area-context
```

**2. `tailwind.config.js` in project root:**
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: { /* tokens from ui-tokens.md */ },
      fontFamily: { /* fonts from ui-tokens.md */ },
    },
  },
  plugins: [],
};
```

**3. `global.css` in project root:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**4. `metro.config.js` in project root:**
```javascript
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);
module.exports = withNativeWind(config, { input: './global.css' });
```

**5. Import `global.css` at the top of `app/_layout.tsx`:**
```typescript
import '../global.css';
```

**6. Add NativeWind types** — create or update `nativewind-env.d.ts`:
```typescript
/// <reference types="nativewind/types" />
```

### Token Naming Rule

Token names in `tailwind.config.js` must NOT include the utility prefix:

```javascript
// Correct — generates bg-deep, text-deep, border-deep
colors: { deep: '#0d0f14' }

// Wrong — generates bg-bg-deep (broken, silent)
colors: { 'bg-deep': '#0d0f14' }
```

### Using className

```tsx
// View with NativeWind
<View className="flex-1 bg-deep px-4" />

// Text
<Text className="text-primary font-sans text-sm" />

// Arabic text — className for font/size, inline style for writingDirection
<Text
  className="font-arabic text-2xl text-primary"
  style={{ writingDirection: 'rtl' }}
>
  {ayah.arabic}
</Text>
```

### Opacity Modifiers

```tsx
// Gold background at 10% opacity
<View className="bg-gold/10" />

// Border at 30% opacity
<View className="border border-gold/30" />
```

Use opacity modifiers — never use 8-digit hex strings for transparent colors.

---

## Expo Router v3

### File-Based Routing

```
app/
  _layout.tsx              → Root layout (wraps everything)
  (tabs)/
    _layout.tsx            → Tab bar config
    index.tsx              → "/" tab (Home)
    verse.tsx              → "/verse" tab
    saved.tsx              → "/saved" tab
  daily-ayah.tsx           → "/daily-ayah" modal
  saved-detail.tsx         → "/saved-detail" modal
  api/
    verse+api.ts           → POST /api/verse
```

### Tab Navigator

```tsx
// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';
import { Feather, MaterialIcons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: { backgroundColor: '#161820', borderTopColor: '#2a2c35' },
        tabBarActiveTintColor: '#c9a84c',
        tabBarInactiveTintColor: '#5a5449',
        headerShown: false,
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ... }} />
      <Tabs.Screen name="verse" options={{ title: 'Verse', tabBarIcon: ... }} />
      <Tabs.Screen name="saved" options={{ title: 'Saved', tabBarIcon: ... }} />
    </Tabs>
  );
}
```

### Modal Navigation

```tsx
// Navigating to a modal with params
import { router } from 'expo-router';

router.push({
  pathname: '/daily-ayah',
  params: { ayahJson: JSON.stringify(ayah) },
});
```

```tsx
// Receiving params in the modal
import { useLocalSearchParams } from 'expo-router';
import type { Ayah } from '@/types';

export default function DailyAyahModal() {
  const { ayahJson } = useLocalSearchParams<{ ayahJson: string }>();
  const ayah: Ayah = JSON.parse(ayahJson);
  // ...
}
```

```tsx
// Modal config in app/_layout.tsx
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="daily-ayah" options={{ presentation: 'modal', headerShown: false }} />
      <Stack.Screen name="saved-detail" options={{ presentation: 'modal', headerShown: false }} />
    </Stack>
  );
}
```

### Server Route (API Route)

```typescript
// app/api/verse+api.ts
// The +api suffix marks this as a server route
// Runs in Node.js — can access process.env.GEMINI_API_KEY

export async function POST(request: Request) {
  // request is a Web API Request object
  const body = await request.json();
  return Response.json({ data: 'result' });
}
```

**Note:** Server routes only work when running `expo start` with `--tunnel` or in EAS production builds. In Expo Go, API routes are not supported — use a development build.

---

## Zustand

### Store Pattern

```typescript
import { create } from 'zustand';

type MyState = {
  value: string;
  loading: boolean;
  setValue: (v: string) => void;
  fetchSomething: () => Promise<void>;
};

export const useMyStore = create<MyState>((set, get) => ({
  value: '',
  loading: false,
  setValue: (value) => set({ value }),
  fetchSomething: async () => {
    set({ loading: true });
    try {
      const result = await someApi();
      set({ value: result, loading: false });
    } catch {
      set({ loading: false });
    }
  },
}));
```

### Using Stores in Components

```tsx
import { useDailyStore } from '@/stores/dailyStore';

export function DailyCard() {
  const ayah = useDailyStore(state => state.ayah);
  const loading = useDailyStore(state => state.loading);
  // ...
}
```

Select only what the component needs — don't subscribe to the whole store.

---

## AsyncStorage

Always use the typed helpers from `lib/asyncStorage.ts`. Never call `AsyncStorage` directly.

```typescript
import { readFromStorage, writeToStorage, removeFromStorage } from '@/lib/asyncStorage';

// Read
const saved = await readFromStorage<SavedAyah[]>('saved_ayahs');
// Returns null if key doesn't exist or parse fails

// Write
await writeToStorage('saved_ayahs', savedArray);
// Silently swallows errors — saves are optimistic

// Remove
await removeFromStorage('some_key');
```

---

## Gemini 2.5 Flash Lite (REST)

### Endpoint

```
POST https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key={GEMINI_API_KEY}
```

Verify the exact model ID string at: https://ai.google.dev/gemini-api/docs/models — model IDs can change between preview and stable releases.

### Request Shape

```typescript
const body = {
  contents: [
    {
      parts: [{ text: promptString }],
    },
  ],
  generationConfig: {
    temperature: 0.4,
    responseMimeType: 'application/json', // forces JSON output
  },
};
```

### Response Parsing

```typescript
const data = await response.json();
const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
const parsed = JSON.parse(text);
```

### Error Handling

| HTTP Status | Meaning | User message |
|---|---|---|
| 429 | Rate limit exceeded | "You've sent a lot of requests. Please wait a moment." |
| 400 | Bad request | "Something went wrong. Please try again." |
| 5xx | Gemini outage | "AI service is temporarily unavailable." |

### Rules

- API key accessed via `process.env.GEMINI_API_KEY` only in `app/api/verse+api.ts`
- Temperature is `0.4` — grounded but not rigid
- Always use `responseMimeType: 'application/json'` for structured output
- Always validate the response against `verse-pool.json` before returning
- Always fall back to a random verse from the detected theme if validation fails

---

## api.alquran.cloud

### Fetch by surah:ayah

```
GET https://api.alquran.cloud/v1/ayah/{surah}:{ayah}/editions/quran-uthmani,en.asad
```

### Fetch by global ayah number (1–6236)

```
GET https://api.alquran.cloud/v1/ayah/{globalNumber}/editions/quran-uthmani,en.asad
```

### Response Shape

Returns an array of two edition objects — index 0 is Arabic (`quran-uthmani`), index 1 is English (`en.asad`).

```typescript
{
  code: 200,
  data: [
    {
      // Arabic edition
      number: 7,             // global number
      numberInSurah: 7,
      text: "صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ...",
      surah: {
        number: 1,
        name: "سُورَةُ ٱلْفَاتِحَةِ",
        englishName: "Al-Faatiha",
        revelationType: "Meccan",
      },
      juz: 1,
      page: 1,
      sajda: false,
    },
    {
      // English edition
      numberInSurah: 7,
      text: "The path of those You have blessed...",
      surah: { number: 1, name: "...", englishName: "Al-Faatiha" },
      // same structure
    }
  ]
}
```

### Rules

- `data[0]` is always Arabic, `data[1]` is always English — editions order matches request
- `sajda` can be a boolean or an object `{ id, recommended, obligatory }` — always convert to `boolean` via `!!arabic.sajda`
- Free API — no auth required — rate limits are generous but not unlimited
- Cache daily ayah in AsyncStorage — avoid re-fetching same day

---

## spa5k Tafseer CDN

### English Tafseer (Ibn Kathir)

```
GET https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsirs/en-tafisr-ibn-kathir/{surah}/{ayah}.json
```

### Arabic Tafseer (Al-Muyassar)

```
GET https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsirs/ar-tafsir-muyassar/{surah}/{ayah}.json
```

### Response Shape

```typescript
{
  surah: number,
  ayah: number,
  text: string,
}
```

### Rules

- Text can be very long for some ayat — TafseerPanel handles length with scrollable maxHeight
- Some ayat may return 404 — always catch and return `null` for those
- Fetch tafseer lazily — only when TafseerPanel is first expanded, not on card mount
- Free CDN — no auth required

---

## react-native-reanimated

### TafseerPanel — maxHeight Animation

```typescript
import Animated, { useSharedValue, withTiming, useAnimatedStyle } from 'react-native-reanimated';

const maxHeight = useSharedValue(0);

const animatedStyle = useAnimatedStyle(() => ({
  maxHeight: maxHeight.value,
  overflow: 'hidden',
}));

const togglePanel = () => {
  maxHeight.value = withTiming(isExpanded ? 0 : 400, { duration: 300 });
  setIsExpanded(prev => !prev);
};

// In JSX:
<Animated.View style={animatedStyle}>
  {/* tafseer content */}
</Animated.View>
```

### Gold Shimmer — DailyCard

```typescript
import Animated, {
  useSharedValue,
  withRepeat,
  withTiming,
  useAnimatedStyle,
} from 'react-native-reanimated';

const shimmerX = useSharedValue(-60);

useEffect(() => {
  shimmerX.value = withRepeat(
    withTiming(400, { duration: 1800 }),
    -1, // infinite
    false
  );
}, []);

const shimmerStyle = useAnimatedStyle(() => ({
  transform: [{ translateX: shimmerX.value }],
}));
```

### ReanimatedSwipeable (swipe-to-delete)

```typescript
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';

// Always use ReanimatedSwipeable — never the deprecated Swipeable
<ReanimatedSwipeable
  renderRightActions={() => (
    <TouchableOpacity onPress={() => onDelete(item.id)} style={deleteStyle}>
      <Feather name="trash-2" size={20} color="white" />
    </TouchableOpacity>
  )}
>
  <SavedItemContent item={item} />
</ReanimatedSwipeable>
```

---

## expo-font + useFonts

```typescript
// app/_layout.tsx
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    'Amiri-Regular': require('../assets/fonts/Amiri-Regular.ttf'),
    'Amiri-Bold': require('../assets/fonts/Amiri-Bold.ttf'),
    'Inter-Regular': require('../assets/fonts/Inter-Regular.ttf'),
    'Inter-Medium': require('../assets/fonts/Inter-Medium.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded) {
      // Load stores, then hide splash
      useDailyStore.getState().loadDaily();
      useSavedStore.getState().loadSaved();
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return <Stack>...</Stack>;
}
```

**Rules:**
- `SplashScreen.preventAutoHideAsync()` must be called at module level (outside the component)
- Load both stores before calling `SplashScreen.hideAsync()`
- Return `null` while fonts are loading — this keeps the native splash screen visible
- Font names in `useFonts` must exactly match the `fontFamily` values in `tailwind.config.js`

---

## expo-sharing

```typescript
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system';

async function shareVerse(ayah: Ayah) {
  const text = `${ayah.arabic}\n\n"${ayah.translation}"\n\n— ${ayah.surahName} ${ayah.surah}:${ayah.ayah}`;
  const uri = FileSystem.documentDirectory + 'verse.txt';
  await FileSystem.writeAsStringAsync(uri, text, { encoding: FileSystem.EncodingType.UTF8 });
  await Sharing.shareAsync(uri);
}
```

Or use React Native's built-in `Share` for simple text share:

```typescript
import { Share } from 'react-native';

async function shareVerse(ayah: Ayah) {
  await Share.share({
    message: `${ayah.arabic}\n\n"${ayah.translation}"\n\n— ${ayah.surahName} ${ayah.surah}:${ayah.ayah}`,
  });
}
```

Use `Share` from React Native for text-only sharing. Use `expo-sharing` only if sharing a file (image, PDF).
