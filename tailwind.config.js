/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef7ff',
          100: '#d9edff',
          500: '#2f7ded',
          600: '#2364c9',
          700: '#1c4f9f',
        },
      },
    },
  },
  plugins: [],
};
