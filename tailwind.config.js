/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0B2B40',
        secondary: '#2c7da0',
        accent: '#61a5c2',
      }
    },
  },
  plugins: [],
}