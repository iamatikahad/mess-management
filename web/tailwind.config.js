/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
      },
      boxShadow: {
        soft: '0 18px 50px rgba(15, 23, 42, 0.08)',
        glow: '0 0 40px rgba(59, 130, 246, 0.15)',
      },
      backgroundImage: {
        'hero-light': 'linear-gradient(135deg, #eef2ff 0%, #e0f2fe 100%)',
        'hero-dark': 'linear-gradient(135deg, #020617 0%, #0f172a 100%)',
      },
    },
  },
  plugins: [],
}
