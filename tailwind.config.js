/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Big Shoulders Display"', 'Impact', 'sans-serif'],
        sans: ['"Public Sans"', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        teal: {
          brand: 'var(--c-teal)',
          deep: 'var(--c-deep)',
          darkaccent: 'var(--c-accent)',
        },
        ice: 'var(--c-ice)',
        surface: 'var(--c-surface)',
        ink: 'var(--c-ink)',
        signal: 'var(--c-signal)',
      },
    },
  },
  plugins: [],
};
