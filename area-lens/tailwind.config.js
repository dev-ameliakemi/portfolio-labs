/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Airbnb-inspired, light theme
        brand: { DEFAULT: '#FF385C', dark: '#E00B41', light: '#FF5A76', tint: '#FFF0F3' },
        ink: { DEFAULT: '#222222', soft: '#484848', muted: '#6A6A6A', faint: '#9AA0A6' },
        surface: { DEFAULT: '#FFFFFF', muted: '#F7F7F7', sunken: '#F0F0F0' },
        line: { DEFAULT: '#EBEBEB', strong: '#DDDDDD' },
        accent: { DEFAULT: '#2563EB', soft: '#EAF0FE' },
        // Risk / status scale
        risk: {
          safe: '#0E9F6E',
          low: '#0E9F6E',
          moderate: '#D97706',
          high: '#E11900',
        },
        safeTint: '#E7F6EF',
        warnTint: '#FDF3E7',
        dangerTint: '#FCECEA',
      },
      fontFamily: {
        sans: [
          'Inter Variable',
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.125rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(0,0,0,0.04), 0 6px 20px rgba(0,0,0,0.06)',
        'card-hover': '0 2px 4px rgba(0,0,0,0.05), 0 12px 32px rgba(0,0,0,0.10)',
        pop: '0 12px 40px rgba(0,0,0,0.14)',
        ring: '0 0 0 1px rgba(0,0,0,0.06)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.4s cubic-bezier(0.16,1,0.3,1) both',
      },
    },
  },
  plugins: [],
};
