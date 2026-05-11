/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f2f9f1',
          100: '#e1f1de',
          200: '#c5e3bf',
          300: '#9cca94',
          400: '#6ea863',
          500: '#4d8c42',
          600: '#3a7131',
          700: '#2f5a27',
          800: '#284822',
          900: '#223d1f',
          950: '#0f210d',
        },
        earth: {
          50: '#f7f6f2',
          100: '#ebe7de',
          200: '#d5cdbc',
          300: '#b8aa90',
          400: '#9d8a6b',
          500: '#8b7556',
          600: '#766048',
          700: '#624f3e',
          800: '#524237',
          900: '#463931',
          950: '#251e19',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
