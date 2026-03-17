import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/modules/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1a5c2a',
          dark: '#0f3d1c',
          light: '#2d7a40',
          50: '#f0f7f1',
          100: '#d9eedd',
          200: '#a5d6a7',
          300: '#81c784',
          400: '#4caf50',
          500: '#2d7a40',
          600: '#1a5c2a',
          700: '#0f3d1c',
          800: '#0a2e14',
          900: '#051a0a',
        },
        secondary: {
          DEFAULT: '#4caf50',
          light: '#81c784',
          dark: '#388e3c',
        },
        endiama: {
          green: '#1a5c2a',
          lime: '#4caf50',
          white: '#ffffff',
          gray: '#f4f6f5',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'shimmer': 'shimmer 1.5s infinite',
        'pulse-green': 'pulseGreen 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-16px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGreen: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(76, 175, 80, 0.4)' },
          '50%': { boxShadow: '0 0 0 8px rgba(76, 175, 80, 0)' },
        },
      },
      boxShadow: {
        'card': '0 2px 8px rgba(26, 92, 42, 0.08)',
        'card-hover': '0 8px 24px rgba(26, 92, 42, 0.16)',
        'sidebar': '4px 0 24px rgba(26, 92, 42, 0.12)',
        'topbar': '0 2px 12px rgba(26, 92, 42, 0.08)',
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
    },
  },
  plugins: [],
}

export default config
