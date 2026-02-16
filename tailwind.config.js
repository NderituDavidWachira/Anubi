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
          blue: '#1e40af', 
          gold: '#ca8a04', 
          green: '#15803d', 
        }
      }
    },
  },
  plugins: [],
}