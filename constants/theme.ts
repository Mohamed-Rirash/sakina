// Single source of truth for design tokens.
// Mirror the color names from tailwind.config.js so NativeWind classes
// and StyleSheet values are always in sync.

export const Colors = {
  // Background layers — darkest to lightest
  deep: '#0d0f14',      // screen background
  surface: '#161820',   // card / primary content surface
  elevated: '#1e2028',  // input bg, modal bg, secondary button bg
  overlay: '#252731',   // small badge bg, close button bg

  // Gold — brand accent
  gold: '#c9a84c',
  goldBg: 'rgba(201,168,76,0.08)',    // tinted bg: ref badge, chip active, count badge
  goldCard: 'rgba(201,168,76,0.22)',  // border on every ayah/verse card
  goldBorder: 'rgba(201,168,76,0.2)', // border on ref badges, count badge
  goldChip: 'rgba(201,168,76,0.45)',  // active border on source/sort chips
  goldDim: 'rgba(201,168,76,0.65)',   // dimmed gold for secondary Arabic labels

  // Text
  textPrimary: '#f0ece4',
  textSecondary: '#9a8f7e',
  textMuted: '#5a5449',

  // Semantic states
  success: '#3d9970',
  successBg: 'rgba(61,153,112,0.07)',
  successBorder: 'rgba(61,153,112,0.35)',
  error: '#c0392b',
  errorBg: 'rgba(192,57,43,0.08)',
  errorBorder: 'rgba(192,57,43,0.3)',

  // Borders and separators
  border: '#2a2c35',
} as const;

export const Fonts = {
  arabic: 'Amiri_400Regular',
  arabicBold: 'Amiri_700Bold',
  sans: 'Inter_400Regular',
  medium: 'Inter_500Medium',
} as const;

// Border radii
export const Radius = {
  xs: 6,    // tiny meta badges (Juz, Page)
  sm: 8,    // ref badges, count badge
  md: 12,   // secondary action buttons
  lg: 14,   // input fields, primary CTA button
  xl: 16,   // cards, close button circle
  pill: 20, // source chips, sort chips, theme badge
  full: 999,
} as const;
