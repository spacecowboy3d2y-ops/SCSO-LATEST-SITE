
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./App.tsx",
    "./index.tsx",
    "./components/**/*.tsx",
    "./pages/**/*.tsx",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#603470',
        'primary-dark': '#502a5e',
        'primary-light': '#f3eef5',
        secondary: '#FDFBF8',
        accent: '#c0a9c8',
        dark: '#1f2937',
        light: '#f9fafb',
        'footer-bg': '#48115f',
        'footer-dark': '#3a104c',
        'footer-accent': '#754487',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      }
    }
  },
  plugins: [],
}