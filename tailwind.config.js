/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0B1C2D',
          800: '#122B46',
        },
        teal: {
          500: '#00B3A4',
          600: '#00998C',
        },
        red: {
          600: '#E53935',
        },
        grey: {
          100: '#F4F6F8',
          500: '#5E6E7E',
        },
        gray: {
          400: '#A1B1C1',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.15em',
      }
    },
  },
  plugins: [],
}
