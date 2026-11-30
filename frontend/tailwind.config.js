/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFDF9',
          100: '#FAF8F5',
          200: '#F5EFE6',
          300: '#EBDDC9',
          400: '#DEC6A3',
        },
        forest: {
          DEFAULT: '#163828',
          dark: '#0F261B',
          light: '#23533B',
          accent: '#2D6A4F',
          surface: '#E8F1EC',
        },
        saffron: {
          DEFAULT: '#FF6B35',
          dark: '#E0531E',
          light: '#FF8A50',
          container: '#FFF2EB',
          amber: '#FAB005',
        },
        primary: {
          DEFAULT: '#163828', // Deep Forest Green as primary anchor
          accent: '#FF6B35',  // Saffron orange for key CTAs
          container: '#FF6B35',
          light: '#23533B',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          card: '#FFFFFF',
          cream: '#FAF8F5',
          subtle: '#F4EFE6',
        },
        ink: {
          DEFAULT: '#1C1917',
          muted: '#78716C',
          subtle: '#A8A29E',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        'app': '24px',
        'card': '20px',
        'pill': '9999px',
      },
      boxShadow: {
        'mobile-subtle': '0 2px 8px -2px rgba(22, 56, 40, 0.06), 0 1px 3px -1px rgba(0, 0, 0, 0.04)',
        'mobile-card': '0 8px 24px -4px rgba(22, 56, 40, 0.08), 0 2px 6px -1px rgba(0, 0, 0, 0.03)',
        'mobile-cta': '0 8px 20px -2px rgba(255, 107, 53, 0.38), 0 3px 8px -2px rgba(224, 83, 30, 0.25)',
        'app-frame': '0 25px 60px -15px rgba(22, 56, 40, 0.18), 0 0 0 1px rgba(22, 56, 40, 0.06)',
      },
      animation: {
        'pulse-subtle': 'pulse 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'steam-rise': 'steam 2.2s ease-out infinite',
        'bubble-float': 'bubble 1.8s ease-in-out infinite',
      },
      keyframes: {
        steam: {
          '0%': { transform: 'translateY(0) scaleX(0.8)', opacity: '0.7' },
          '50%': { transform: 'translateY(-14px) scaleX(1.1)', opacity: '0.4' },
          '100%': { transform: 'translateY(-28px) scaleX(1.4)', opacity: '0' },
        },
        bubble: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-6px) scale(1.15)' },
        }
      }
    },
  },
  plugins: [],
}
