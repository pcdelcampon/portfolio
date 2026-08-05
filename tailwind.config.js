/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './project_template.html',
    './projects/**/*.html',
    './assets/js/**/*.js'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        brand: {
          50: '#e0f8f9',
          100: '#b8eff1',
          300: '#5ce1e6',
          500: 'var(--color-primary, #00bfc4)',
          600: '#009aa3',
          900: '#006f75',
          secondary: 'var(--color-secondary, #f8766d)',
        },
        dark: {
          bg: '#0f172a',
          card: '#1e293b',
          text: '#f8fafc',
        }
      }
    },
  },
  plugins: [],
}
