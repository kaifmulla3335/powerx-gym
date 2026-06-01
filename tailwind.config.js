/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      screens: { xs: '480px' },
      fontFamily: {
        display: ['Oxanium', 'sans-serif'],
        body:    ['Rajdhani', 'sans-serif'],
        mono:    ['DM Mono', 'monospace'],
      },
      colors: {
        cyan: {
          100: '#cffafe', 200: '#a5f3fc', 300: '#67e8f9',
          400: '#22d3ee', 500: '#06b6d4', 600: '#0891b2',
          700: '#0e7490', 800: '#155e75', 900: '#164e63',
        },
        blue: {
          100: '#dbeafe', 200: '#bfdbfe', 300: '#93c5fd',
          400: '#60a5fa', 500: '#0066FF', 600: '#0052CC',
          700: '#003f99', 800: '#002d80', 900: '#001a66',
        },
        violet: {
          100: '#ede9fe', 200: '#ddd6fe', 300: '#c4b5fd',
          400: '#a78bfa', 500: '#7B2FFF', 600: '#5b21b6',
          700: '#4c1d95', 800: '#3b1578', 900: '#2e115a',
        },
      },
    },
  },
  plugins: [],
}