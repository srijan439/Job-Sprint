/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f5f7ff',
          100: '#ebf0fe',
          200: '#dae3fd',
          300: '#bdcbfc',
          400: '#98abf9',
          500: '#6d81f5',
          600: '#5a66ed',
          700: '#4c52db',
          800: '#3f44b2',
          900: '#383c8e',
          950: '#212353',
        },
      }
    },
  },
  plugins: [],
}