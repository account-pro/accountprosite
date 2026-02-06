/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0A1D3B',
        'royal-blue': '#1B4E9B',
        'soft-white': '#F6F8FC',
        silver: '#D9DFE9',
        slate: '#6D7480',
      },
      fontFamily: {
        heading: ['Work Sans', 'Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

