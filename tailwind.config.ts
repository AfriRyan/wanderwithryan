/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
      colors: {
        forest: {
          50:  '#f0f7e6',
          100: '#d9edbf',
          200: '#b6d98a',
          300: '#8ec252',
          400: '#6aaa2a',
          500: '#4d8c18',
          600: '#3b6d11',
          700: '#2a500a',
          800: '#1a3306',
          900: '#0d1a03',
        },
      },
    },
  },
  plugins: [],
};
