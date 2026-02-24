/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        good: '#0f766e',
        warn: '#b45309',
        bad: '#b91c1c'
      }
    }
  },
  plugins: []
};
