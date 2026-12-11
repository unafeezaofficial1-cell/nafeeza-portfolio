/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          light: '#FAF8F5',
          DEFAULT: '#F5F3EE',
          dark: '#EAE6DC',
          subtle: '#E2DDCF',
        },
        ink: {
          light: '#4A4A4A',
          DEFAULT: '#181818',
          deep: '#0F0F0F',
          muted: '#71717A',
        },
        cobalt: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#0f172a',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Instrument Serif"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'paper-sm': '0 2px 8px -2px rgba(24, 24, 24, 0.05)',
        'paper': '0 12px 32px -8px rgba(24, 24, 24, 0.08), 0 4px 12px -2px rgba(24, 24, 24, 0.04)',
        'paper-lg': '0 25px 50px -12px rgba(24, 24, 24, 0.12), 0 8px 24px -4px rgba(24, 24, 24, 0.06)',
        'card-hanging': '0 30px 60px -15px rgba(24, 24, 24, 0.22), 0 10px 25px -5px rgba(24, 24, 24, 0.10)',
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
      },
    },
  },
  plugins: [],
}

