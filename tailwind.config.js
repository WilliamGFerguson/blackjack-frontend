/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,vue}",
  ],
  theme: {
    extend: {
      boxShadow: {
         'inset-green': 'inset 4px 4px 10px var(--green-800)',
      }
    },
  },
  plugins: [],
}