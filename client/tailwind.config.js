/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0f172a',
          medium: '#1e293b',
          blue: '#1d4ed8',
          'blue-dark': '#1e3a8a',
          green: '#10b981',
          'green-dark': '#047857',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Outfit', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
