/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        espresso: {
          DEFAULT: '#1A0F0A',
          light:   '#241510',
          mid:     '#2E1B12',
        },
        cream: {
          DEFAULT: '#F5ECD7',
          dim:     '#C9B99A',
          muted:   '#8A7A68',
        },
        terracotta: {
          DEFAULT: '#C4622D',
          light:   '#D97B45',
          dark:    '#9B4D22',
        },
        gold:  '#D4A857',
        ink:   '#0D0805',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        mono:    ['"IBM Plex Mono"', 'monospace'],
        serif:   ['"Cormorant Garamond"', 'serif'],
      },
      letterSpacing: {
        widest2: '0.25em',
        widest3: '0.35em',
        widest4: '0.45em',
      },
    },
  },
  plugins: [],
};
