/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1B4D5C',
        'primary-dark': '#143842',
        secondary: '#2A7B8E',
        accent: '#E87722',
        'accent-dark': '#C9631A',
        'bg-light': '#F0F7FA',
        'text-primary': '#1A1A1A',
        'text-secondary': '#555555',
        'badge-gold': '#D4A843'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif']
      },
      boxShadow: {
        card: '0 1px 3px rgba(15, 36, 49, 0.06), 0 1px 2px rgba(15, 36, 49, 0.04)',
        'card-hover': '0 4px 16px rgba(15, 36, 49, 0.10), 0 2px 4px rgba(15, 36, 49, 0.04)'
      },
      borderRadius: {
        DEFAULT: '8px'
      }
    }
  },
  plugins: []
}
