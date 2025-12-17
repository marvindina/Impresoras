/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#2FA94B',
          dark: '#282A28',
          text: '#4A4A4A',
          hover: '#27A045',
          light: '#EFFFF2',
          border: '#E5E5E5',
          ricoh: '#D61B3E'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}