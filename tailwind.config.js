
/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0a1628',
          light: '#0f1d32',
        },
        charcoal: {
          DEFAULT: '#1a2332',
          light: '#243044',
        },
        ivory: {
          DEFAULT: '#f8f6f1',
          light: '#faf8f3',
        },
        stone: '#e8e2d8',
        gold: '#c9a96e',
        steel: '#4a6fa5',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
