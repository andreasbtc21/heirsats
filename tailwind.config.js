/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bitcoin: {
          50: '#fef3e2',
          100: '#fde4b8',
          200: '#fbc78a',
          300: '#f8a55c',
          400: '#f5853a',
          500: '#f7931a',
          600: '#e8821a',
          700: '#d16e1a',
          800: '#b85a1a',
          900: '#9f461a',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Monaco', 'Cascadia Code', 'Roboto Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
