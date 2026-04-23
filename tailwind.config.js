/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'on-surface': '#1a1a2e',
        'on-surface-variant': '#424754',
        'primary': '#0058be',
        'primary-container': '#2170e4',
        'surface': '#fcf8ff',
        'surface-container': '#efecff',
        'surface-container-low': '#f5f2ff',
        'surface-container-lowest': '#ffffff',
        'outline-variant': '#c2c6d6',
        'on-background': '#1a1a2e',
      },
      fontFamily: {
        headline: ['Plus Jakarta Sans', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        label: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        xl: '1.5rem',
        full: '9999px',
      },
    },
  },
  plugins: [],
}
