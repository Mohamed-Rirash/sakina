# Project Overview

## About the App

**Sakina (سكينة)** — Arabic for tranquility, serenity, peace of soul.

A Quran companion app for Expo/React Native. The user describes how they feel, and the app surfaces the most resonant Quranic verse for that moment. Every day a different ayah is waiting for them. Anything that moves them can be saved and revisited.

No accounts. No cloud. No backend except a single server route for Gemini. Everything lives on the device.

---

## Three Core Features

### 1. Mood-to-Verse

The user writes how they're feeling — a few words or a paragraph. Gemini 2.5 Flash Lite reads it, identifies the emotional theme, and selects the most fitting ayah from a curated pool of 150 validated verses mapped to 16 themes. The verse is shown with Arabic text, English translation, and expandable tafseer.

### 2. Ayah of the Day

A deterministic daily verse — same formula for everyone, unique per calendar day. Shown on the home screen with a gold shimmer card. Tap to open the full detail modal with Juz, Page, Sajda metadata, Arabic text, translation, and tafseer.

### 3. Saved Ayahs

Bookmark any verse from any screen. Persisted in AsyncStorage. A dedicated saved tab shows the full list, sortable by newest, oldest, or surah order. Swipe to delete. Tap to open the full detail modal.

---

## Screens

```
(tabs)/index.tsx         → Home — Ayah of the Day card
(tabs)/verse.tsx         → Mood-to-Verse — text input + verse result
(tabs)/saved.tsx         → Saved Ayahs — list with sort + swipe-to-delete
daily-ayah.tsx           → Modal: full daily ayah detail
saved-detail.tsx         → Modal: saved ayah full detail
```

---

## Navigation

Three tabs: **Home**, **Verse**, **Saved**. Bottom tab bar. No drawer, no sidebar.

Modals slide up from the bottom (`presentation: "modal"`) for daily ayah and saved ayah details.

---

## API Sources

| Source | Purpose | Auth |
|---|---|---|
| Gemini 2.5 Flash Lite (REST) | Verse selection from mood text | API key — server-side only |
| api.alquran.cloud | Arabic text + English translation | None |
| spa5k CDN (jsdelivr) | English and Arabic tafseer | None |

---

## Emotional Theme Map

16 themes that Gemini chooses from. Each maps to a set of curated ayat in `data/verse-pool.json`.

| Theme | Emotional signal |
|---|---|
| grief | loss, death, deep sadness |
| anxiety | worry, overwhelm, nervousness |
| gratitude | thankfulness, blessings, appreciation |
| hope | optimism, future, longing |
| guidance | confusion, direction, decisions |
| patience | waiting, hardship, endurance |
| forgiveness | guilt, mistakes, seeking pardon |
| love | devotion, relationships, care |
| trust | tawakkul, reliance on Allah |
| strength | determination, resilience, power |
| repentance | tawbah, returning to Allah |
| peace | tranquility, contentment, calm |
| loneliness | isolation, disconnection |
| confusion | doubt, uncertainty, lost |
| fear | dread, existential fear |
| joy | happiness, celebration, delight |

---

## AsyncStorage Schema

| Key | Type | Contents |
|---|---|---|
| `daily_ayah_{YYYY-MM-DD}` | `string` (JSON) | Cached `Ayah` object for that date |
| `saved_ayahs` | `string` (JSON) | `SavedAyah[]` array |
| `tafseer_language` | `string` | `'en'` or `'ar'` (default `'en'`) |

---

## Daily Ayah Selection Logic

```
seed = ((year × 366) + dayOfYear) % 6236 + 1
```

Pure device-side computation. Produces a global Quran ayah number (1–6236). Fetched from api.alquran.cloud using global number. Cached in AsyncStorage keyed by `"YYYY-MM-DD"`. No network call on cache hit.

---

## Features Out of Scope

- Authentication or accounts of any kind
- Cloud sync or remote persistence
- Community features or sharing feeds
- Full Quran browser (not a complete mushaf reader)
- Audio recitation
- Prayer times or Qibla
- Light mode (dark mode only)
- Push notifications
- In-app purchases
