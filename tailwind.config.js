/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#E94E2B',
        'primary-dark': '#D03D1C',
        navy: '#231F54',
        'navy-light': '#2E296B',
        'off-white': '#FFF8F6',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Poppins"', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
