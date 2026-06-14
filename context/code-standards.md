# Code Standards

Implementation rules and conventions for the entire project. Follow these in every session without exception.

---

## Engineering Mindset

- **Think before implementing** — understand what is being built and why before writing a single line
- **Read context files first** — never assume, always verify against architecture.md and project-overview.md
- **Scope is sacred** — only build what the current feature requires, never beyond
- **One thing at a time** — complete one feature fully before touching the next
- **Clean over clever** — simple readable code a junior developer can understand is always preferred
- **Failures are expected** — wrap API calls in try/catch, always handle errors

---

## TypeScript

- Strict mode enabled in `tsconfig.json` — no exceptions
- Never use `any` — use `unknown` and narrow the type
- Never use type assertions (`as SomeType`) unless absolutely necessary
- All function parameters and return types explicitly typed
- Use `type` for object shapes and unions — use `interface` only for extendable component props
- All async functions have proper error handling — never let promises float
- Use `const` by default — `let` only when reassignment is required

---

## Expo / React Native Conventions

- Expo managed workflow — never eject unless absolutely forced
- Expo Router v3 for all navigation — no React Navigation imported directly
- All components are client-side by default (React Native has no Server Components)
- `app/api/verse+api.ts` is the only server-side code — it runs in Node.js via Expo Dev Server / EAS
- The Gemini API key lives only in `process.env.GEMINI_API_KEY` — only accessible in `app/api/` files
- Never reference `process.env.GEMINI_API_KEY` in `components/`, `stores/`, `lib/`, or `app/(tabs)/`
- `SafeAreaView` or Expo Router's safe area handling always wraps screen content — never hardcode status bar height
- Use `KeyboardAvoidingView` on screens with text input (verse.tsx)

---

## File and Folder Naming

- Folders: kebab-case — `(tabs)`, `verse-pool`
- Component files: PascalCase — `AyahCard.tsx`, `TafseerPanel.tsx`
- Store files: camelCase — `dailyStore.ts`, `savedStore.ts`
- Lib files: camelCase — `quranApi.ts`, `dailySeed.ts`
- Type file: camelCase — `index.ts`
- One component per file — never export multiple components from one file
- No barrel exports — never create `index.ts` re-export files in `components/` or `stores/`

---

## Component Structure

Every component follows this exact order:

```typescript
// 1. External imports
import { useState } from 'react';
import { View, Text } from 'react-native';

// 2. Internal imports
import { AyahCard } from '@/components/AyahCard';
import type { Ayah } from '@/types';

// 3. Type definitions
type Props = {
  ayah: Ayah;
  isExpanded: boolean;
};

// 4. Component
export function TafseerPanel({ ayah, isExpanded }: Props) {
  // state
  // derived values
  // handlers
  // return JSX
}
```

- Always named exports — never default exports for components
- Props type defined directly above the component
- No inline styles except `writingDirection: 'rtl'` on Arabic text

---

## Zustand Store Structure

```typescript
// stores/dailyStore.ts
import { create } from 'zustand';
import type { Ayah } from '@/types';
import { fetchAyahByNumber } from '@/lib/quranApi';
import { getDailyAyahNumber, getTodayKey } from '@/lib/dailySeed';
import { readFromStorage, writeToStorage } from '@/lib/asyncStorage';

type DailyState = {
  ayah: Ayah | null;
  loading: boolean;
  error: string | null;
  setError: (error: string | null) => void;
  loadDaily: () => Promise<void>;
};

export const useDailyStore = create<DailyState>((set) => ({
  ayah: null,
  loading: false,
  error: null,
  setError: (error) => set({ error }),
  loadDaily: async () => {
    set({ loading: true, error: null });
    try {
      const key = `daily_ayah_${getTodayKey()}`;
      const cached = await readFromStorage<Ayah>(key);
      if (cached) {
        set({ ayah: cached, loading: false });
        return;
      }
      const globalNumber = getDailyAyahNumber();
      const ayah = await fetchAyahByNumber(globalNumber);
      await writeToStorage(key, ayah);
      set({ ayah, loading: false });
    } catch {
      set({ error: 'Could not load today\'s verse. Check your connection.', loading: false });
    }
  },
}));
```

Rules:
- Every store action that can fail has try/catch
- Loading state set to false in both success and error paths
- Error messages are user-facing plain language — never raw error strings

---

## AsyncStorage Helpers

```typescript
// lib/asyncStorage.ts

import AsyncStorage from '@react-native-async-storage/async-storage';

export async function readFromStorage<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function writeToStorage<T>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Background write failure — store is already updated optimistically
  }
}

export async function removeFromStorage(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch {
    // Ignore
  }
}
```

Rules:
- Always use these helpers — never call `AsyncStorage` directly in stores or components
- `readFromStorage` returns `null` on parse failure — caller handles null
- `writeToStorage` swallows errors silently — saves are always optimistic

---

## API Route Handler (Gemini Route)

```typescript
// app/api/verse+api.ts

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // validate
    // call Gemini
    // validate response against verse-pool.json
    return Response.json({ ... });
  } catch {
    return Response.json({ error: 'Something went wrong' }, { status: 500 });
  }
}
```

Rules:
- Every route handler has try/catch
- Never expose raw error messages in the response
- Validate request body before processing
- Always validate Gemini output before returning — apply fallback if invalid

---

## Error Handling

- Never use empty catch blocks — always handle (log or set error state)
- User-facing errors are plain English — never expose status codes, exception messages, or stack traces
- API errors go to store error state — never crash the component
- AsyncStorage failures are swallowed silently (saves are optimistic) — log with `console.error` only

---

## Import Aliases

Always use the `@/` alias. Never use relative imports that climb more than one level.

```typescript
// Correct
import { AyahCard } from '@/components/AyahCard';
import { useSavedStore } from '@/stores/savedStore';
import type { Ayah } from '@/types';

// Never
import { AyahCard } from '../../../components/AyahCard';
```

---

## Comments

- No comments explaining what the code does — well-named identifiers do that
- Comments only for why — non-obvious decisions, workarounds, constraints
- Never leave TODO comments in committed code

---

## Dependencies — Approved List

Never install a new package without a clear reason. Check if Expo or React Native already provides it first.

| Package | Purpose |
|---|---|
| `expo` | App shell and SDK |
| `expo-router` | File-based navigation + server routes |
| `nativewind` | Tailwind CSS for React Native |
| `tailwindcss` | Required by NativeWind |
| `zustand` | State management |
| `@react-native-async-storage/async-storage` | Local persistence |
| `expo-font` | Custom font loading |
| `expo-splash-screen` | Splash screen control |
| `expo-sharing` | Native share sheet |
| `@expo/vector-icons` | Feather + MaterialIcons |
| `react-native-gesture-handler` | ReanimatedSwipeable for swipe-to-delete |
| `react-native-reanimated` | TafseerPanel maxHeight animation, shimmer |

Do not install any other package without updating this list first.
