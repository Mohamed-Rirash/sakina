# Progress Tracker

Update this file after every completed phase or significant task. Any session reading this should immediately know what is done, what is in progress, and what is next.

---

## Current Status

**Phase:** Phase 9 complete — all phases done  
**Last completed:** Phase 9 — Polish (2026-06-13)  
**Next:** Manual verification + EAS build

---

## Progress

### Phase 1 — Project Skeleton ✅

- [x] Expo project scaffolded (blank-typescript template, Expo 56, RN 0.85)
- [x] All dependencies installed — nativewind 4.2.5, zustand 5.0.14, async-storage, reanimated 3.17.5, gesture-handler
- [x] `tailwind.config.js` with all tokens (token names have NO utility prefix — verified)
- [x] `global.css` created
- [x] `metro.config.js` with NativeWind preset
- [x] `nativewind-env.d.ts` created
- [x] Fonts via `@expo-google-fonts/amiri` + `@expo-google-fonts/inter` (bundled TTFs — no manual download needed)
- [x] `app/_layout.tsx` — fonts via expo-font useFonts(), SplashScreen, Stack navigator, modals configured
- [x] `app/(tabs)/_layout.tsx` — 3 tabs (Home/Verse/Saved), gold active tint, dark tab bar
- [x] Stub screens created (index, verse, saved, daily-ayah, saved-detail)
- [x] `types/index.ts` — all TypeScript types defined
- [x] TypeScript check: 0 errors
- [ ] **Verify on device:** App runs, 3 tabs visible, dark background, gold active tab, Arabic "سكينة" visible on Home

### Phase 2 — Data Assets ✅

- [x] `types/index.ts` — all 8 TypeScript types (done in Phase 1)
- [x] `data/verse-pool.json` — 144 ayat across 16 themes, 9 per theme
- [x] `lib/asyncStorage.ts` — typed readFromStorage, writeToStorage, removeFromStorage
- [x] `lib/dailySeed.ts` — getDailyAyahNumber, getTodayKey
- [x] TypeScript check: 0 errors
- [ ] **Manual validation:** spot-check verse references against api.alquran.cloud

### Phase 3 — Gemini API Route ✅

- [x] `app/api/verse+api.ts` — buildPrompt, POST handler, validation against verse pool, fallback, 429 handling
- [x] `.env.local` — GEMINI_API_KEY placeholder (user must fill in real key)
- [x] Gemini response validated before returning — invalid refs fall back to random from detected theme
- [x] TypeScript check: 0 errors
- [ ] **Verify:** add real GEMINI_API_KEY to .env.local and test with curl or Expo dev server

### Phase 4 — Ayah of the Day ✅

- [x] `lib/quranApi.ts` — fetchAyah, fetchAyahByNumber
- [x] `lib/tafseerApi.ts` — fetchTafseer (EN + AR, spa5k CDN)
- [x] `stores/dailyStore.ts` — Zustand store with error, setError, cache check
- [x] `stores/savedStore.ts` — stub (implemented Phase 7)
- [x] `components/EmptyState.tsx`
- [x] `components/DailyCard.tsx` — gold shimmer (LinearGradient), pulsing skeleton, Arabic RTL text, metadata row, error state
- [x] `app/(tabs)/index.tsx` — wired to DailyCard
- [x] `app/_layout.tsx` — loadDaily() + loadSaved() called after fonts load, before splash hide
- [x] expo-linear-gradient installed
- [x] TypeScript check: 0 errors
- [ ] **Verify on device:** today's ayah shows, shimmer visible, tap opens modal stub

### Phase 5 — Mood-to-Verse ✅

- [x] `lib/api.ts` — getApiUrl() handles LAN and tunnel mode correctly
- [x] `stores/verseStore.ts` — mood, result, theme, loading, error, fetchVerse (calls /api/verse → then quranApi), reset
- [x] `components/MoodInput.tsx` — multiline input, gold submit button, disabled on empty/loading, "Finding verse…" text
- [x] `components/AyahCard.tsx` — surah/ayah reference in gold, Arabic RTL Amiri text, translation
- [x] `app/(tabs)/verse.tsx` — KeyboardAvoidingView, MoodInput, error banner, theme divider, AyahCard
- [x] 429 error handled with specific user message
- [x] TypeScript check: 0 errors
- [ ] **Verify on device:** type mood → tap Find Verse → verse appears; empty input stays disabled

### Phase 6 — TafseerPanel ✅

- [x] `components/TafseerPanel.tsx` — lazy fetch on first expand, RN Animated maxHeight (no useNativeDriver), hides itself if tafseer is null after fetch, defaultExpanded prop for modals
- [x] `AyahCard` refactored to pure content (no card container) — card wrapping done by parent so TafseerPanel shares the same surface
- [x] TafseerPanel placed inside card container in verse.tsx, collapsed by default
- [x] TypeScript check: 0 errors
- [ ] **Verify on device:** tap Tafseer toggle → panel expands with animation, text loads, chevron flips

### Phase 7 — Saved Ayahs ✅

- [x] `stores/savedStore.ts` — optimistic toggleSave, remove(id), loadSaved, AsyncStorage persistence
- [x] `app/_layout.tsx` — GestureHandlerRootView added (required for Swipeable)
- [x] `components/VerseActions.tsx` — bookmark (Feather outline / MaterialIcons filled in success green) + share (RN Share.share)
- [x] `components/SavedItem.tsx` — Swipeable (non-Reanimated) with red delete action, navigates to saved-detail modal
- [x] `components/SavedList.tsx` — FlatList, sort bar (Newest/Oldest/Surah), empty state
- [x] `app/(tabs)/saved.tsx` — wired to SavedList
- [x] VerseActions added below result card in verse.tsx
- [x] TypeScript check: 0 errors
- [ ] **Verify on device:** bookmark verse → appears in Saved tab → swipe to delete → survives relaunch

### Phase 8 — Modals ✅

- [x] `app/daily-ayah.tsx` — full detail modal: close button, metadata row (Juz/Page/Sajda badge), card + AyahCard + TafseerPanel (defaultExpanded, maxHeight 800), fixed bottom VerseActions bar
- [x] `app/saved-detail.tsx` — full detail modal: close button, card + AyahCard + TafseerPanel (defaultExpanded, maxHeight 800), fixed bottom VerseActions bar; converts SavedAyah → Ayah (juz/page/sajda defaulted to 0/0/false)
- [x] DailyCard navigates to daily-ayah modal with `ayahJson` param (was already implemented in Phase 4)
- [x] SavedItem navigates to saved-detail modal with `savedAyahJson` param (was already implemented in Phase 7)
- [x] TypeScript check: 0 errors
- [ ] **Verified:** Modal slides up, content scrolls, actions bar pinned, tafseer expanded by default

### Phase 9 — Polish ✅

- [x] Sajda badge on DailyCard — was already implemented (gold "Sajda" text in metaRow)
- [x] `stores/settingsStore.ts` — tafseerLang: 'en'|'ar', persisted to AsyncStorage key `tafseer_language`, loadSettings() called on app start
- [x] `components/TafseerPanel.tsx` — EN/AR toggle in header row: active lang in gold, inactive in muted; re-fetches when lang changes (only if already fetched); Arabic tafseer uses Amiri 18px RTL
- [x] `app/_layout.tsx` — loadSettings() added before loadDaily()/loadSaved()
- [x] `eas.json` — development/preview/production build profiles
- [x] `app.json` — splash config added: splash-icon.png, backgroundColor #0d0f14
- [x] TypeScript check: 0 errors
- [ ] **Manual:** Airplane mode — verify all screens show graceful error states, no crashes
- [ ] **Manual:** App icon — replace `assets/icon.png` with custom design (gold on #0d0f14)
- [ ] **Manual:** EAS build — `npx eas build --platform android --profile preview`

---

## Decisions Made During Build

**Reanimated 4 incompatible with Expo Go — replaced with RN built-in Animated.** Reanimated 4 (required by Expo SDK 54) uses TurboModules that Expo Go doesn't support — `installTurboModule` call mismatch crashes the module. All animation in this project uses React Native's built-in `Animated` API instead. For Phase 6 TafseerPanel: use `Animated.timing` on `maxHeight` (no `useNativeDriver`). For Phase 7 swipe-to-delete: use `Swipeable` from `react-native-gesture-handler` (the non-Reanimated version) or `PanResponder`.

**Phase 1 — Fonts via @expo-google-fonts instead of manual TTF download.** Used `@expo-google-fonts/amiri` and `@expo-google-fonts/inter` packages. They bundle TTF files with the package — no manual download needed. Font names registered: `Amiri_400Regular`, `Amiri_700Bold`, `Inter_400Regular`, `Inter_500Medium`. These names match the tailwind.config.js fontFamily values exactly.

**Phase 1 — Single `useFonts` call from `expo-font`.** Rather than calling separate `useFonts` hooks from each google-fonts package (which risks React hook rules violations), we use `expo-font`'s `useFonts` directly with `require()` paths to the TTF files inside node_modules.

---

## Notes

_Add notes here as the build progresses._
