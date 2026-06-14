# Build Plan

## Core Principle

Full screen UI built and verified on device before any logic is wired. Then logic is added one piece at a time. Every phase must be visually verified before moving to the next. No invisible backend phases.

---

## Phase 1 — Project Skeleton

### Tasks

1. Create Expo project:
   ```bash
   npx create-expo-app@latest sakina --template blank-typescript
   cd sakina
   ```

2. Install all dependencies:
   ```bash
   npx expo install nativewind tailwindcss react-native-reanimated react-native-safe-area-context
   npx expo install @react-native-async-storage/async-storage
   npx expo install expo-font expo-splash-screen expo-sharing
   npx expo install @expo/vector-icons
   npx expo install react-native-gesture-handler
   npm install zustand
   ```

3. Create `tailwind.config.js` with all tokens from `ui-tokens.md` (colors + fontFamily). Token names must NOT include utility prefix.

4. Create `global.css`:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

5. Create `metro.config.js`:
   ```javascript
   const { getDefaultConfig } = require('expo/metro-config');
   const { withNativeWind } = require('nativewind/metro');
   const config = getDefaultConfig(__dirname);
   module.exports = withNativeWind(config, { input: './global.css' });
   ```

6. Create `nativewind-env.d.ts`:
   ```typescript
   /// <reference types="nativewind/types" />
   ```

7. Download font files to `assets/fonts/`:
   - `Amiri-Regular.ttf` — Google Fonts (Amiri)
   - `Amiri-Bold.ttf` — Google Fonts (Amiri)
   - `Inter-Regular.ttf` — Google Fonts (Inter)
   - `Inter-Medium.ttf` — Google Fonts (Inter)

8. Create `app/_layout.tsx`:
   - Import `../global.css` at top
   - `SplashScreen.preventAutoHideAsync()` at module level
   - `useFonts()` loading all four fonts
   - Return `null` while fonts load (keeps native splash visible)
   - Stack navigator with `(tabs)`, `daily-ayah`, and `saved-detail` screens
   - `daily-ayah` and `saved-detail` as `presentation: 'modal'`

9. Create `app/(tabs)/_layout.tsx`:
   - Three tabs: index (Home), verse (Verse), saved (Saved)
   - Tab bar: `bg-surface`, border top `border-border`
   - Active: `text-gold`, Inactive: `text-muted`
   - Icons: Feather `home`, `compass`, `bookmark`

10. Create stub screens — each returns a simple `<View className="flex-1 bg-deep" />`:
    - `app/(tabs)/index.tsx`
    - `app/(tabs)/verse.tsx`
    - `app/(tabs)/saved.tsx`
    - `app/daily-ayah.tsx`
    - `app/saved-detail.tsx`

### Verification

- App launches on iOS simulator or Android emulator
- Three tabs visible, gold active tab color working
- Background is `deep` dark color
- No white flash on startup
- Font loaded (test with a single Arabic text on the home stub)

---

## Phase 2 — Data Assets

### Tasks

1. Create `types/index.ts` with all types from architecture.md:
   - `Ayah`, `TafseerData`, `SavedAyah`, `VersePoolEntry`, `VersePool`, `MoodVerseResponse`, `TafseerLanguage`, `SortOrder`

2. Create `data/verse-pool.json` with 150 curated ayat across 16 themes.
   Structure:
   ```json
   {
     "grief": [
       { "surah": 2, "ayah": 156 },
       ...
     ],
     "anxiety": [...],
     ...
   }
   ```
   Themes: grief, anxiety, gratitude, hope, guidance, patience, forgiveness, love, trust, strength, repentance, peace, loneliness, confusion, fear, joy.
   Target: ~9-10 verses per theme = ~150 total.
   
   **Critical:** Every surah:ayah reference must be validated manually. Test a sample in the Quran API before adding to the pool.

3. Create `lib/asyncStorage.ts` with typed helpers (`readFromStorage`, `writeToStorage`, `removeFromStorage`).

4. Create `lib/dailySeed.ts` with `getDailyAyahNumber()` and `getTodayKey()`.

### Verification

- `types/index.ts` compiles with no errors
- `verse-pool.json` has 16 top-level keys
- Manually verify 3 random ayat from the pool exist in api.alquran.cloud: `https://api.alquran.cloud/v1/ayah/{surah}:{ayah}`

---

## Phase 3 — Gemini API Route

### Tasks

1. Create `app/api/verse+api.ts`:
   - `buildPrompt(moodText, versePool)` function — see architecture.md for exact implementation
   - `POST` handler with full implementation from architecture.md
   - 429 handling with specific user message
   - Validation against verse-pool.json with random fallback

2. Add `GEMINI_API_KEY` to `.env.local` (create if not exists).

3. Verify Expo is configured to load `.env` files (Expo SDK 49+ does this automatically for `EXPO_PUBLIC_` vars, but server-side `process.env` vars work without the prefix in API routes).

### Verification

Test with curl or a REST client:
```bash
curl -X POST http://localhost:8081/api/verse \
  -H "Content-Type: application/json" \
  -d '{"mood": "I am feeling very anxious and overwhelmed"}'
```
Expected: `{ "surah": ..., "ayah": ..., "theme": "anxiety", "confidence": "high" }`

Test 429 response by temporarily setting a wrong API key format.

---

## Phase 4 — Ayah of the Day

### Tasks

1. Create `lib/quranApi.ts` with `fetchAyah(surah, ayah)` and `fetchAyahByNumber(globalNumber)`.

2. Create `lib/tafseerApi.ts`:
   ```typescript
   export async function fetchTafseer(surah: number, ayah: number, lang: TafseerLanguage): Promise<string | null> {
     const base = 'https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsirs';
     const path = lang === 'en'
       ? `en-tafisr-ibn-kathir/${surah}/${ayah}.json`
       : `ar-tafsir-muyassar/${surah}/${ayah}.json`;
     try {
       const res = await fetch(`${base}/${path}`);
       if (!res.ok) return null;
       const data = await res.json();
       return data.text ?? null;
     } catch {
       return null;
     }
   }
   ```

3. Create `stores/dailyStore.ts` with full implementation (must include `error: string | null` and `setError` action).

4. Wire `loadDaily()` and `loadSaved()` (stub for now) in `app/_layout.tsx` — called after fonts loaded, before `SplashScreen.hideAsync()`.

5. Create `components/EmptyState.tsx` — reusable empty/error state.

6. Create `components/DailyCard.tsx`:
   - Shows ayah reference (Surah name + ayah number) in gold
   - Arabic text with Amiri font, RTL
   - English translation below
   - Gold shimmer animation using react-native-reanimated
   - Tappable — navigates to `daily-ayah` modal with ayah as JSON param
   - Loading skeleton while `dailyStore.loading` is true
   - Error state if `dailyStore.error` is set

7. Wire `app/(tabs)/index.tsx` — render `DailyCard` with daily store data.

### Verification

- Home screen shows today's verse on launch
- Arabic text visible, correct RTL direction
- Gold shimmer animation running
- Kill app and relaunch — same verse shown (cached), no network call
- Change device date to tomorrow — different verse shown

---

## Phase 5 — Mood-to-Verse

### Tasks

1. Create `stores/verseStore.ts` with full Zustand implementation.
   - `fetchVerse()` calls `fetch('/api/verse', { method: 'POST', body: JSON.stringify({ mood }) })`
   - Handles 429 with specific error message
   - Resets result before each new fetch

2. Create `components/MoodInput.tsx`:
   - Multiline TextInput, min height 100px
   - `bg-surface`, `border-border`, `rounded-xl`
   - Placeholder: "How are you feeling right now?"
   - Submit button disabled when `mood.trim().length === 0` or `verseStore.loading`
   - Button text: "Find Verse" / "Finding verse..." while loading

3. Create `components/AyahCard.tsx`:
   - Surah name (English) + ayah number in gold as header
   - Arabic text: Amiri, 28px, RTL, line height 48px
   - English translation: Inter, 15px, `text-primary`, line height 22px
   - Empty/null state: nothing rendered

4. Wire `app/(tabs)/verse.tsx`:
   - `KeyboardAvoidingView` wrapping content
   - MoodInput at top
   - AyahCard below (hidden until result exists)
   - Error banner when `verseStore.error` is set
   - Theme label (e.g. "Matched theme: patience") shown below verse

### Verification

- Type a mood → tap Find Verse → verse appears
- Button disabled on empty input
- Button shows "Finding verse..." while loading
- 429 error shows correct user message
- Theme label visible below verse

---

## Phase 6 — TafseerPanel

### Tasks

1. Create `components/TafseerPanel.tsx`:
   - Header row: "TAFSEER" label (uppercase, `text-muted`, `text-xs`) + chevron toggle button
   - Fetch tafseer on first expand (lazy — not on mount)
   - `maxHeight` animation: 0 → 400, 300ms, react-native-reanimated
   - `overflow: 'hidden'` on animated container
   - Loading state while tafseer is fetching
   - Null/empty state: hide panel entirely if tafseer is null after fetch
   - Tafseer text: `text-secondary`, `text-sm`, `font-sans`, `leading-relaxed`
   - `isExpanded` prop: `false` by default (verse screen), `true` by default (modals)

2. Add TafseerPanel below AyahCard in `app/(tabs)/verse.tsx`.

### Verification

- Tafseer panel hidden by default on verse screen
- Tap to expand — smooth maxHeight animation
- Tafseer text appears after brief loading
- Chevron rotates up when expanded
- Some ayat may have no tafseer — panel hides itself for those

---

## Phase 7 — Saved Ayahs

### Tasks

1. Create `stores/savedStore.ts`:
   - `loadSaved()` reads from AsyncStorage key `saved_ayahs`
   - `toggleSave(ayah)`: if already saved → remove (filter by id), if not → add to front of array
   - Save is optimistic: store updates first, then `writeToStorage` fires (not awaited in toggle)
   - `isSaved(id)` returns boolean by searching `saved` array

2. Create `components/VerseActions.tsx`:
   - Two icon buttons: Save (bookmark) and Share
   - Bookmark icon: Feather `bookmark` when unsaved, MaterialIcons `bookmark` when saved
   - Saved icon color: `text-success`, unsaved: `text-secondary`
   - Share calls `Share.share({ message: formatted verse text })`
   - Receives `ayah: Ayah` as prop

3. Add VerseActions below TafseerPanel in `app/(tabs)/verse.tsx`.

4. Create `components/SavedItem.tsx`:
   - `ReanimatedSwipeable` wrapping the row content
   - Right action: red delete zone (72px wide, `bg-error`, `rounded-r-xl`) with Feather `trash-2`
   - Row content: surah name + ayah reference, first line of translation truncated to 1 line
   - `text-secondary` for reference, `text-primary` for translation snippet
   - Tappable — navigates to `saved-detail` modal

5. Create `components/SavedList.tsx`:
   - `FlatList` of SavedItems
   - Sort bar at top: "Newest", "Oldest", "Surah" buttons
   - Active sort button: `text-gold`, inactive: `text-secondary`
   - Sort logic applied to saved array before render
   - Empty state when no saved ayahs

6. Wire `app/(tabs)/saved.tsx` with SavedList.

7. Wire `loadSaved()` in `app/_layout.tsx` (already stubbed in Phase 4 — unwire the stub).

### Verification

- Save a verse from verse screen → appears in saved tab immediately
- Swipe to delete → removed from list
- Sort buttons reorder the list
- Empty state shows when no saves
- Kill and relaunch — saved ayahs persist

---

## Phase 8 — Modals

### Tasks

1. Create `app/daily-ayah.tsx` (full detail modal):
   - Receives ayah as JSON param (`ayahJson`)
   - Close button top-right: Feather `x`, `text-secondary`
   - Metadata row: Juz, Page, Sajda (show "Sajda" badge in gold if sajda is true)
   - AyahCard (Arabic + translation)
   - TafseerPanel (`isExpanded={true}` by default)
   - Fixed bottom bar with VerseActions (outside ScrollView)
   - Layout: `View flex-1 bg-elevated` → `ScrollView flex-1` → sibling `View` for bottom bar

2. Create `app/saved-detail.tsx` (full detail modal):
   - Receives saved ayah as JSON param (`savedAyahJson`)
   - Same layout as daily-ayah modal
   - Shows same: close button, metadata, AyahCard, TafseerPanel, VerseActions

3. Wire DailyCard to navigate to `daily-ayah` modal.

4. Wire SavedItem to navigate to `saved-detail` modal.

### Verification

- Tap daily card → modal slides up from bottom
- All content visible and scrollable
- Tafseer expanded by default in modal
- VerseActions bar stays pinned at bottom while scrolling
- Tap close → modal dismisses
- Same for saved detail modal

---

## Phase 9 — Polish

### Tasks

1. Verify all error states across all screens with airplane mode.

2. Add Sajda badge to DailyCard (small gold label "Sajda" when `ayah.sajda === true`).

3. Tafseer language setting:
   - Read `tafseer_language` from AsyncStorage on app start
   - Add EN/AR toggle in saved-detail modal or a settings screen
   - Persist selection to AsyncStorage

4. App icon — replace default Expo icon with a custom one (gold crescent on deep background, or simple calligraphic design). Create and place in `assets/icon.png`.

5. Splash screen — customize `assets/splash.png` to match app aesthetic (dark background, gold text).

6. Final pass on all screens: check font rendering, spacing, color tokens, edge cases.

7. Create `eas.json` for EAS Build configuration:
   ```json
   {
     "cli": { "version": ">= 10.0.0" },
     "build": {
       "development": { "developmentClient": true, "distribution": "internal" },
       "preview": { "distribution": "internal" },
       "production": {}
     }
   }
   ```

### Verification

- Airplane mode: all screens show graceful error states, no crashes
- Sajda badge visible on appropriate verses
- Tafseer language toggle persists across sessions
- App icon and splash screen match aesthetic
- EAS build completes without errors

---

## Feature Count

| Phase | Features |
|---|---|
| Phase 1 — Project Skeleton | Foundation |
| Phase 2 — Data Assets | verse-pool.json, types |
| Phase 3 — Gemini API Route | verse selection |
| Phase 4 — Ayah of the Day | home screen |
| Phase 5 — Mood-to-Verse | verse tab |
| Phase 6 — TafseerPanel | expandable tafseer |
| Phase 7 — Saved Ayahs | saved tab + bookmark |
| Phase 8 — Modals | daily + saved detail |
| Phase 9 — Polish | settings, icons, EAS |
