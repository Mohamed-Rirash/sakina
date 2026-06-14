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
        // Backgrounds — token names have NO utility prefix
        deep:     '#0d0f14',
        surface:  '#161820',
        elevated: '#1e2028',
        overlay:  '#252731',

        // Gold accent
        gold:       '#c9a84c',
        'gold-dim': '#a88a3d',

        // Text
        primary:   '#f0ece4',
        secondary: '#9a8f7e',
        muted:     '#5a5449',

        // Semantic
        success: '#3d9970',
        error:   '#c0392b',

        // Border
        border: '#2a2c35',
      },
      fontFamily: {
        arabic:        ['Amiri_400Regular'],
        'arabic-bold': ['Amiri_700Bold'],
        sans:          ['Inter_400Regular'],
        'sans-medium': ['Inter_500Medium'],
      },
    },
  },
  plugins: [],
};
