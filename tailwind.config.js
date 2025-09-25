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
          50: '#F4F1E9',
          100: '#E8E0D1',
          200: '#D8AF6A',
          300: '#C49A4A',
          400: '#B0852A',
          500: '#9C700A',
          600: '#7D5A08',
          700: '#5E4306',
          800: '#3F2C04',
          900: '#1F1602',
        },
        secondary: {
          50: '#F0F7FF',
          100: '#E0EFFF',
          200: '#80B0DA',
          300: '#5A9BD1',
          400: '#3486C8',
          500: '#1D436C',
          600: '#17355A',
          700: '#112748',
          800: '#0B1936',
          900: '#050B24',
        },
        dark: {
          50: '#F8F9FA',
          100: '#E9ECEF',
          200: '#DEE2E6',
          300: '#CED4DA',
          400: '#ADB5BD',
          500: '#6C757D',
          600: '#495057',
          700: '#343A40',
          800: '#071929',
          900: '#021020',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      width: {
        '70': '17.5rem', // 280px
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

