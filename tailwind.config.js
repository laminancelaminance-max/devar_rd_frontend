/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // For React components
    "./public/index.html"          // Optional for CRA
  ],
  theme: {
    extend: {},
  },
  plugins: [require('tailwind-scrollbar-hide')],

}
