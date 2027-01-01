/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        accent: {
          DEFAULT: '#FF5A1F',
          hover: '#FF6E3A',
          dim: '#E04810',
        },
        void: {
          0: '#000000',
          1: '#0A0A0A',
          2: '#111111',
          3: '#171717',
          4: '#1F1F1F',
        },
      },
    },
  },
  plugins: [],
};
