# Memory — Sakina سكينة Build Session

Last updated: 2026-06-13

## What was built

**Phase 1–7** — complete (see prior sessions). All core screens, stores, and components working.

**Phase 8 — Modals (completed prior session)**
- `app/daily-ayah.tsx` — full detail modal: close button, AyahCard, TafseerPanel (defaultExpanded, maxExpandedHeight=800), VerseActions fixed bottom bar
- `app/saved-detail.tsx` — same layout, converts SavedAyah → Ayah shape for AyahCard/VerseActions

**This session — Bug fixes and feature additions:**

**Fix 1 — Tafseer CDN URL** (`lib/tafseerApi.ts`)
- Changed BASE from `.../tafsirs` to `.../tafsir` (typo was the real folder name on jsDelivr)
- `en-tafisr-ibn-kathir` (with the typo) IS the real folder name in the repo — not a bug

**Fix 2 — Verse API not reaching server** (`app.json`, `app/api/verse+api.ts`)
- Root cause: dev server logs showed `"apiRoutes": false` and `env:load files: []`
- Fix A: added `"output": "server"` to `app.json` web block → enables API routes in Expo Router 6
- Fix B: added `dotenv.config({ path: '.env.local' })` at top of `verse+api.ts` → loads GEMINI_API_KEY even when Expo's worker process skips env propagation
- Result: verse finding now works end to end

**Fix 3 — TafseerPanel permanently hid on fetch failure** (`components/TafseerPanel.tsx`)
- Old code: on null response → `setHidden(true)` → toggle disappeared permanently, no retry possible
- Fix: removed `hidden` state entirely; on failure, collapse panel and reset `hasFetched` to `false` → user can tap toggle again to retry

**Fix 4 — ngrok tunnel** (`package.json`)
- Installed `@expo/ngrok@^4.1.3` as devDependency (was missing entirely)
- Bundles ngrok v2.3.41 via `@expo/ngrok-bin` — no auth token required
- **Note: tunnel may still be failing** — last user report said it still doesn't work after install. Possible OS-level network block or ngrok outage. Check https://status.ngrok.com/

**Feature — Multiple tafseer sources** (4 files changed)
- `lib/tafseerApi.ts`: added `TafseerSource` type and `TAFSEER_SOURCES` array (5 sources), `DEFAULT_SOURCE_ID = 'ibn-kathir-en'`, updated `fetchTafseer` signature to take `sourcePath: string` instead of `lang`
- `stores/settingsStore.ts`: replaced `tafseerLang: TafseerLanguage` with `tafseerSourceId: string`, persists under key `'tafseer_source'`
- `types/index.ts`: removed `TafseerLanguage` type (no longer used anywhere)
- `components/TafseerPanel.tsx`: full rewrite — horizontal scrollable chips row showing 5 sources; per-source caching (`Record<string, string>`); switching sources shows cached text instantly; last selected source persists via settingsStore; Arabic sources render with Amiri font + RTL

**5 tafseer sources (all verified 100% coverage of verse pool):**
1. `ibn-kathir-en` → `en-tafisr-ibn-kathir` (default, English)
2. `mukhtasar-en` → `en-tafsir-al-mukhtasar` (English, concise)
3. `muyassar-ar` → `ar-tafsir-muyassar` (Arabic, simplified)
4. `saadi-ar` → `ar-tafsir-as-saadi` (Arabic, As-Saadi)
5. `ibn-kathir-ar` → `ar-tafsir-ibn-kathir` (Arabic, Ibn Kathir)

## Decisions made

**Expo SDK 54 / expo-router 6** — `"output": "server"` required in `app.json` web block for API routes to be served. Without it, `apiRoutes: false` in dev server and POST to `/api/verse` gets no handler.

**dotenv explicit load in API route** — Expo Router 6's API route worker process does not inherit `.env.local` from the parent CLI process (shows `files: [], env: {}` in start.log). Explicit `require('dotenv').config({ path: '.env.local' })` at module top is the fix.

**TafseerPanel: no permanent hide** — failing tafseer fetch collapses the panel and resets the fetch guard so the user can retry. Never set hidden=true permanently.

**Multiple tafseer sources**: per-source cache in component state (not persisted); selected source ID persisted in settingsStore. `fetchTafseer` takes a `sourcePath` string — callers look up the path from `TAFSEER_SOURCES`.

**@expo/ngrok v4.1.3 uses ngrok v2** — no auth token needed. Older API, more permissive for dev use.

## Problems solved

**`tafsirs` vs `tafsir`** — jsDelivr CDN path is `/tafsir/` (no s). The folder `en-tafisr-ibn-kathir` has a typo in its name but that IS the real folder — do not "fix" it.

**`apiRoutes: false`** — Expo Router 6 requires `"web": { "output": "server" }` in app.json to enable API routes. Previously was missing, causing all POST requests to `/api/verse` to return a bare response → client fell through to generic "Something went wrong."

**`.env.local` not loading in API route worker** — Expo CLI loads the file in the main process but the separate API route worker starts clean. Fix is explicit dotenv load inside the module.

**TafseerPanel disappearing** — old `setHidden(true)` on failed fetch permanently removed the Tafseer toggle from the UI with no recovery path. Now removed entirely.

## Current state

**All phases complete (1–8).** TypeScript: 0 errors.

Working (after `npx expo start --clear` restart):
- Verse tab: mood → Gemini → verse displayed with Arabic + translation
- TafseerPanel: tap "Tafseer" → expands → 5 source chips → fetch + display; switching sources is instant if cached; Arabic sources RTL with Amiri font
- Saved/daily-ayah modals: TafseerPanel defaultExpanded=true, maxExpandedHeight=800
- Bookmark/share working, saved list with sort, swipe-to-delete

Known issue:
- **Tunnel (`--tunnel`) still failing** for user despite `@expo/ngrok` being installed. Possible causes: ngrok outage, firewall, or OS network restriction. Workaround: use `--lan` if on same WiFi as device.

## Next session starts with

**Investigate tunnel issue** if it's still blocking device testing:
1. Check `npx expo start --lan` as fallback (same WiFi required)
2. Check https://status.ngrok.com/ for outages
3. Try running ngrok directly: `node node_modules/@expo/ngrok-bin/bin/ngrok.js http 8081` and check the error
4. If ngrok requires auth: create free account at ngrok.com, run `node node_modules/@expo/ngrok-bin/bin/ngrok.js authtoken TOKEN`

**Then look at remaining polish / features** per build-plan.md and progress-tracker.md.

## Open questions

- **Tunnel failure root cause** — not yet diagnosed. User rejected direct ngrok test command in session.
- **verse-pool.json** — 144 verse references not fully validated against alquran.cloud.
- **Gemini model ID** — using `gemini-2.5-flash-lite` — confirmed working in testing.
