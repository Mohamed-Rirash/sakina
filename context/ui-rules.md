# UI Rules

Hard rules for building Sakina's UI. Every rule has a number. When a rule is violated, reference it by number. No exceptions unless a rule explicitly states one.

---

## Arabic Text

**1.** All Arabic text uses `font-arabic` (Amiri-Regular). Arabic bold text uses `font-arabic-bold` (Amiri-Bold). Never use Inter for Arabic.

**2.** All Arabic text has `text-right` and `writingDirection: 'rtl'` (via `style={{ writingDirection: 'rtl' }}`). NativeWind does not have a `writingDirection` utility — apply it via inline style.

**3.** Ayah Arabic text size is always 28px with line height 48px. Never shrink it for any layout reason — adjust the container instead.

**4.** The surah name in Arabic uses `font-arabic-bold` at 20px in `text-gold`.

**5.** Never mix Arabic and Latin text in the same `<Text>` element. Use separate elements.

**6.** The bismillah (بسم الله الرحمن الرحيم) is not added automatically. Only show it when it is part of the fetched ayah text.

---

## Layout

**7.** Screen horizontal padding is always `px-4` (16px). Never go narrower.

**8.** Gap between screen sections is `gap-6` (24px). Gap between cards is `gap-4` (16px).

**9.** App background is always `bg-deep`. Never render content directly on anything other than `bg-deep`.

**10.** Cards use `bg-surface rounded-2xl border border-border p-4`. Never use colored card backgrounds — color lives inside the card via text, borders, and badges, not on the card surface itself.

**11.** Never use `position: 'absolute'` for UI chrome (buttons, bars). Use normal flow layout. The only exception is the gold shimmer overlay on DailyCard.

**12.** The bottom tab bar never overlaps content. Always use Expo Router's safe area handling.

**13.** ScrollViews that share a screen with a fixed bottom bar must use `flex: 1` on both the ScrollView and the outer wrapper. The fixed bar lives outside the ScrollView as a sibling.

---

## Color

**14.** Dark mode only. Never add a `colorScheme` check or light mode branch.

**15.** Never hardcode hex values in component files. Always use NativeWind token classes.

**16.** Never use raw Tailwind color scales like `text-yellow-400` or `bg-gray-800`. Only project tokens from `tailwind.config.js`.

**17.** Gold (`text-gold`, `border-gold`, `bg-gold`) is used for: ayah reference markers, card decorative borders, shimmer animation, active tab icons, active tab labels. Not for large background fills.

**18.** Use `bg-gold/10` or `bg-gold/20` opacity modifiers for subtle tints. Never use 8-digit hex opacity (e.g., `#c9a84c1a`).

**19.** Saved/bookmarked state is always `text-success` (green). Unsaved is `text-secondary`. Never use gold for the saved state.

---

## Loading States

**20.** Every network call has a loading state. Never render an empty UI while data is being fetched.

**21.** Loading states use a pulsing opacity animation (fade 0.3 → 1 → 0.3, 1200ms loop) on a placeholder block with `bg-surface rounded-xl`. Never use a spinner for content that has a defined shape.

**22.** The Find Verse button shows "Finding verse..." text and is disabled while `verseStore.loading` is true.

**23.** The daily card shows a skeleton shimmer while `dailyStore.loading` is true.

---

## Saved / Bookmark

**24.** Save is always optimistic. The Zustand store updates immediately when the user taps the bookmark. AsyncStorage write happens in the background. Never block the UI on the AsyncStorage write.

**25.** The bookmark icon uses Feather `bookmark` for the unsaved (outline) state. It uses MaterialIcons `bookmark` for the saved (filled) state. Feather has no filled bookmark.

**26.** Tapping bookmark on an already-saved ayah unsaves it immediately (optimistic). No confirmation dialog.

**27.** `SavedAyah.id` is always `"${surah}:${ayah}"`. The `isSaved()` check uses this id for O(n) lookup. Never use a UUID or any other id format for saved ayahs.

---

## Modals

**28.** Modals use Expo Router's `presentation: "modal"` — they slide up from the bottom. Never implement a custom slide-up animation when the native modal already handles it.

**29.** Every modal has a close button in the top-right corner (`Feather x`, 22px, `text-secondary`).

**30.** Modal layout is always: outer `View flex-1 bg-elevated` → `ScrollView flex-1` for content → sibling `View` for the fixed bottom action bar. The action bar is never inside the ScrollView.

**31.** Tafseer is expanded by default inside modals. Tafseer is collapsed by default on the verse screen and home screen.

**32.** Modals never have a bottom tab bar visible. Expo Router handles this automatically.

---

## Navigation

**33.** Three tabs only: Home, Verse, Saved. Never add a fourth tab.

**34.** Tab icons use `text-gold` and `text-gold` label when active. `text-muted` icon and `text-muted` label when inactive.

**35.** Never use `router.push` to navigate to a tab — use the tab press directly. Only use `router.push` for modals.

**36.** Navigating to a modal passes route params for the ayah data. Modals do not re-fetch data the parent already has — they receive it as params.

---

## TafseerPanel

**37.** TafseerPanel animates `maxHeight` between 0 and 400 in 300ms. Never animate `height` — React Native cannot animate `height: 'auto'`.

**38.** TafseerPanel uses `overflow: 'hidden'` on the animated container so content is clipped during animation.

**39.** The tafseer toggle button shows `chevron-down` when collapsed and `chevron-up` when expanded.

**40.** If tafseer text is null or empty for a verse, hide the TafseerPanel entirely. Never show an empty panel.

**41.** Tafseer language (EN/AR) is read from AsyncStorage key `tafseer_language`. Default is `'en'`. The preference persists across sessions.

---

## Performance

**42.** SavedList uses `FlatList`, not `ScrollView`. Never map over an array to render a list of saved items — use `FlatList` for anything that can have more than ~5 items.

**43.** Ayah data fetched from the Quran API is never re-fetched if it is already in the Zustand store. Stores are in-memory cache.

**44.** Gold shimmer animation uses `useNativeDriver: true`. Never run the shimmer on the JS thread.

---

## Error States

**45.** Every error shown to the user uses plain language. Never expose raw API errors, status codes, or stack traces.

**46.** Specific error messages by scenario:
- Gemini 429 rate limit: "You've sent a lot of requests. Please wait a moment."
- Quran API failure: "Could not load this verse. Check your connection and try again."
- AsyncStorage failure: "Could not save your changes. Please try again."
- Gemini generic failure: "Something went wrong. Please try again."
- Empty PDF text (not applicable to this app — no PDF features)

---

## Components

**47.** Never use default exports for components. Always use named exports.

**48.** One component per file. Never export two components from one file.

**49.** Props type is defined directly above the component, not in `types/index.ts` (unless the type is shared across multiple components).

**50.** No inline styles except for `writingDirection: 'rtl'` on Arabic text (not available as a NativeWind class) and any value that must be computed at runtime.

---

## Do Nots

**51.** Never use `console.log` in committed code. Use `console.error` only for genuine error handling.

**52.** Never add a light mode. If a `useColorScheme` import appears, delete it.

**53.** Never import from `app/api/` in any client component or store. The Gemini route is called via `fetch('/api/verse')` from the store — never imported directly.

**54.** Never use `height: 'auto'` in an Animated.Value animation. React Native does not support it.

**55.** Never use deprecated `Swipeable` from `react-native-gesture-handler`. Always use `ReanimatedSwipeable` from `react-native-gesture-handler/ReanimatedSwipeable`.
