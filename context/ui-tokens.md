# UI Tokens

Design tokens for Sakina. Dark mode only. Islamic aesthetic — deep blacks, warm gold, Arabic typography. All tokens defined in `tailwind.config.js` and used via NativeWind utility classes.

---

## Critical Rule — Token Naming

Token names in `tailwind.config.js` must **NOT** include the utility prefix.

```javascript
// Correct — name is "deep", class becomes bg-deep / text-deep
colors: { deep: '#0d0f14' }

// Wrong — name is "bg-deep", class becomes bg-bg-deep (double prefix, silently broken)
colors: { 'bg-deep': '#0d0f14' }
```

This is a silent failure — NativeWind applies nothing and shows no error.

---

## tailwind.config.js — Complete Token Definition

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
      colors: {
        // Backgrounds
        deep:     '#0d0f14',   // Main app background
        surface:  '#161820',   // Cards, panels
        elevated: '#1e2028',   // Modals, bottom sheets, overlays
        overlay:  '#252731',   // Pressed states, secondary overlays

        // Gold accent
        gold:     '#c9a84c',   // Primary accent — ayah markers, borders, shimmer
        'gold-dim': '#a88a3d', // Dimmed gold — secondary decorative use

        // Text
        primary:   '#f0ece4',  // Main text (warm white)
        secondary: '#9a8f7e',  // Labels, metadata, captions
        muted:     '#5a5449',  // Disabled, placeholder, very secondary

        // Semantic
        success: '#3d9970',    // Saved bookmark state
        error:   '#c0392b',    // Error messages

        // Border
        border: '#2a2c35',     // Default dividers and card borders
      },
      fontFamily: {
        arabic:        ['Amiri-Regular'],
        'arabic-bold': ['Amiri-Bold'],
        sans:          ['Inter-Regular'],
        'sans-medium': ['Inter-Medium'],
      },
    },
  },
  plugins: [],
};
```

---

## Color Usage Guide

### Backgrounds

| Element | Class |
|---|---|
| App background | `bg-deep` |
| Card / panel | `bg-surface` |
| Modal / bottom sheet | `bg-elevated` |
| Pressed / overlay | `bg-overlay` |

### Text

| Element | Class |
|---|---|
| Heading, body text | `text-primary` |
| Labels, metadata | `text-secondary` |
| Disabled, placeholder | `text-muted` |
| Arabic text | `text-primary` with `font-arabic` |

### Gold Accent

Used for: ayah reference markers, card decorative borders, shimmer animation, divider lines on featured content. Never as a background fill on large surfaces.

| Element | Class |
|---|---|
| Icon, marker, decorative text | `text-gold` |
| Border highlight | `border-gold` |
| Shimmer gradient | `bg-gold/20` (with opacity modifier) |
| Subtle background tint | `bg-gold/10` |

### Saved / Bookmark

| State | Class |
|---|---|
| Unsaved (outline) | `text-secondary` |
| Saved (filled) | `text-success` |
| Success background | `bg-success/10` |

### Borders

| Use | Class |
|---|---|
| Default divider | `border-border` |
| Gold highlight border | `border-gold/30` |
| Subtle separator | `border-border/50` |

---

## Typography

| Element | Font | Size | Weight | Color |
|---|---|---|---|---|
| Arabic ayah text | Amiri-Regular | 28px | 400 | `text-primary` |
| Arabic surah name | Amiri-Bold | 20px | 700 | `text-gold` |
| Ayah number marker | Inter-Regular | 12px | 400 | `text-gold` |
| English translation | Inter-Regular | 15px | 400 | `text-primary` |
| Surah name (English) | Inter-Medium | 14px | 500 | `text-secondary` |
| Body text | Inter-Regular | 14px | 400 | `text-primary` |
| Label / caption | Inter-Regular | 12px | 400 | `text-secondary` |
| Metadata (Juz, Page) | Inter-Regular | 12px | 400 | `text-muted` |
| Tab bar label | Inter-Medium | 11px | 500 | `text-secondary` (inactive) / `text-gold` (active) |
| Button text | Inter-Medium | 14px | 500 | depends on variant |

Line heights:
- Arabic ayah text: 48px (generous — Arabic text needs room)
- English body: 22px

---

## Spacing

Standard Tailwind spacing scale. Common usage in this app:

| Class | Value | Usage |
|---|---|---|
| `p-4` | 16px | Card internal padding |
| `p-6` | 24px | Modal internal padding |
| `px-4` | 16px | Screen horizontal padding |
| `gap-2` | 8px | Inline badge gaps |
| `gap-3` | 12px | Between card sections |
| `gap-4` | 16px | Between cards |
| `gap-6` | 24px | Between screen sections |
| `mt-2` | 8px | Between ayah reference and text |
| `py-3` | 12px | Action bar padding |

---

## Component Tokens

### Ayah Card

```
background:    bg-surface
border:        border border-border rounded-2xl
padding:       p-4
shadow:        none (dark mode — borders do the separation)
```

### Daily Card (Home Screen)

```
background:    bg-surface
border:        border border-gold/30 rounded-2xl
padding:       p-5
shimmer:       LinearGradient from transparent → bg-gold/20 → transparent
shimmer-width: 60px
shimmer-speed: 1800ms loop
```

### TafseerPanel

```
background:    bg-elevated
border-top:    border-t border-border
padding:       px-4 py-3
animation:     maxHeight 0 → 400, 300ms ease-in-out
header:        text-secondary text-xs font-sans uppercase tracking-wide
body:          text-secondary text-sm font-sans leading-relaxed
```

### Buttons

**Primary (Find Verse):**
```
background:    bg-gold
text:          text-deep font-sans-medium text-sm
border-radius: rounded-xl
padding:       px-6 py-3
disabled:      opacity-40
```

**Icon button (Save / Share):**
```
background:    bg-elevated
border-radius: rounded-full
size:          40×40px
icon-size:     20px
```

### Bottom Tab Bar

```
background:    bg-surface
border-top:    border-t border-border
active icon:   text-gold
active label:  text-gold text-xs font-sans-medium
inactive icon: text-muted
inactive label: text-muted text-xs font-sans
```

### MoodInput

```
background:    bg-surface
border:        border border-border rounded-xl
padding:       p-4
text:          text-primary text-sm font-sans leading-relaxed
placeholder:   text-muted
min-height:    100px (multiline)
```

### Swipe Delete Action

```
background:    bg-error
icon:          Feather trash-2, white, 20px
width:         72px
border-radius: right side rounded-xl
```

### Empty State

```
icon:          48px, text-muted
heading:       text-secondary text-sm font-sans-medium
subtext:       text-muted text-xs font-sans
gap:           gap-2 between icon and text
```

---

## Animation Specs

### Gold Shimmer (DailyCard)

Linear shimmer sweep from left to right using Animated.Value + translateX.

```
gradient:   transparent → gold/20 → transparent
width:      60px gradient stripe
duration:   1800ms
loop:       true, repeat with useNativeDriver: true
delay:      0
easing:     linear
```

### TafseerPanel Expand/Collapse

Uses `maxHeight` animated from 0 to a fixed max value. Never animate `height` — React Native cannot animate `height: 'auto'`.

```
maxHeight range:  0 → 400
duration:         300ms
easing:           ease-in-out
overflow:         hidden (clips content during animation)
```

### Modal Presentation

Expo Router `presentation: "modal"` — slides up from bottom natively. No custom animation needed.

---

## Icons

Using `@expo/vector-icons`.

| Use | Set | Name |
|---|---|---|
| Home tab | Feather | `home` |
| Verse tab | Feather | `compass` |
| Saved tab — outline | Feather | `bookmark` |
| Saved tab — filled | MaterialIcons | `bookmark` |
| Bookmark — outline | Feather | `bookmark` |
| Bookmark — filled | MaterialIcons | `bookmark` |
| Share | Feather | `share-2` |
| Close modal | Feather | `x` |
| Expand tafseer | Feather | `chevron-down` |
| Collapse tafseer | Feather | `chevron-up` |
| Delete (swipe) | Feather | `trash-2` |

**Note:** Feather has no filled bookmark icon. Always use `MaterialIcons "bookmark"` for the filled/saved state.

---

## Invariants

- Dark mode only — never add light mode variants
- Never use hardcoded hex values in component files — always use NativeWind token classes
- Never use raw Tailwind color classes like `text-purple-500` — use project tokens only
- Gold (`#c9a84c`) is the only accent — never use other yellow or amber variants
- Arabic text always uses `font-arabic` — never a Latin font on Arabic content
- Token names in `tailwind.config.js` never include the utility prefix
- `bg-gold/10` opacity syntax for subtle tints — not 8-digit hex like `#c9a84c1a`
