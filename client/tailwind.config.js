/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        indigo: {
          50: '#f0fdf4',   // emerald-50
          100: '#dcfce7',  // emerald-100
          200: '#bbf7d0',  // emerald-200
          300: '#86efac',  // emerald-300
          400: '#4ade80',  // emerald-400
          500: '#10b981',  // emerald-500
          600: '#059669',  // emerald-600
          700: '#047857',  // emerald-700
          800: '#065f46',  // emerald-800
          900: '#064e3b',  // emerald-900
          950: '#022c22',  // emerald-950
        },
        primary: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
          950: '#022c22',
        },
        purple: {
          50: '#fffbeb',   // amber-50
          100: '#fef3c7',  // amber-100
          200: '#fde68a',  // amber-200
          300: '#fcd34d',  // amber-300
          400: '#fbbf24',  // amber-400
          500: '#f59e0b',  // amber-500
          600: '#d97706',  // amber-600
          700: '#b45309',  // amber-700
          800: '#92400e',  // amber-800
          900: '#78350f',  // amber-900
          950: '#451a03',  // amber-950
        },
      },
    },
  },
  plugins: [],
}
