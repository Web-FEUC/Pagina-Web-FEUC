/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#4BCAAD',
        secondary: '#192936',
        accent: '#FCC216',
        coral: '#FE3E00',
        blue: '#9750F8',
        ink: '#0F172A',
      },
      boxShadow: {
        card: '0 18px 45px -22px rgba(15, 23, 42, 0.35)',
      },
    },
  },
  plugins: [],
}

