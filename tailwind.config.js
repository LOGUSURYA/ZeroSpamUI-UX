/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cyber: {
          darkest: '#0B0F17',
          bg: '#0F172A',
          card: '#1E293B',
          cardHover: '#24344D',
          border: '#334155',
          borderLight: '#475569',
          accent: '#3B82F6',
          accentHover: '#2563EB',
          blue: '#60A5FA',
          purple: '#8B5CF6',
          safe: '#10B981',
          warning: '#F59E0B',
          danger: '#EF4444',
          critical: '#DC2626',
        },
      },
      fontFamily: {
        sans: [
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          '"Noto Sans"',
          'sans-serif',
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"'
        ],
        mono: [
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          '"Liberation Mono"',
          '"Courier New"',
          'monospace'
        ],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '0.95rem', letterSpacing: '0.02em' }], // 11px
        'xs': ['0.75rem', { lineHeight: '1.1rem', letterSpacing: '0.015em' }],    // 12px
        'sm': ['0.84375rem', { lineHeight: '1.25rem', letterSpacing: '0.01em' }], // 13.5px
        'base': ['0.9375rem', { lineHeight: '1.45rem' }],                         // 15px
        'lg': ['1.0625rem', { lineHeight: '1.6rem' }],                           // 17px
        'xl': ['1.25rem', { lineHeight: '1.75rem', letterSpacing: '-0.01em' }],   // 20px
        '2xl': ['1.5rem', { lineHeight: '2rem', letterSpacing: '-0.02em' }],      // 24px
        '3xl': ['1.875rem', { lineHeight: '2.25rem', letterSpacing: '-0.025em' }], // 30px
      },
      boxShadow: {
        'card': '0 4px 20px -2px rgba(0, 0, 0, 0.35)',
        'elevated': '0 10px 30px -4px rgba(0, 0, 0, 0.45)',
        'blue-glow': '0 0 20px rgba(59, 130, 246, 0.2)',
        'threat-glow': '0 0 20px rgba(239, 68, 68, 0.25)',
        'safe-glow': '0 0 20px rgba(16, 185, 129, 0.25)',
      },
      animation: {
        'pulse-subtle': 'pulseSubtle 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.65' },
        },
      },
    },
  },
  plugins: [],
}
