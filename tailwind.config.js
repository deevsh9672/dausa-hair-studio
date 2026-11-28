/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFBF7',
          100: '#FAF7F2',
          200: '#F5EFEB',
          300: '#ECE3D7',
          400: '#DECFC0',
        },
        charcoal: {
          700: '#3A3A3A',
          800: '#262626',
          900: '#171717',
          950: '#0F0F0F',
        },
        gold: {
          50: '#FBF8EF',
          100: '#F6EECD',
          200: '#EEDDA0',
          300: '#E4C96E',
          400: '#D4AF37', // signature champagne gold
          500: '#C5A059',
          600: '#A6823B',
          700: '#7F6229',
        },
        rosegold: {
          50: '#FCF7F7',
          100: '#F8ECEB',
          200: '#F0D4D3',
          300: '#E2B4B4',
          400: '#CE8B8E',
          500: '#B76E79', // signature rose gold
          600: '#9B545F',
        },
        blush: {
          50: '#FDF8F7',
          100: '#FAF0ED',
          200: '#F5E1DC',
          300: '#EAC9C1',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Poppins"', '"Inter"', '"Noto Sans Devanagari"', 'sans-serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        hindi: ['"Noto Sans Devanagari"', '"Poppins"', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 10px 40px -10px rgba(183, 110, 121, 0.12), 0 0 20px 0 rgba(212, 175, 55, 0.08)',
        'luxury-hover': '0 20px 50px -10px rgba(183, 110, 121, 0.22), 0 0 30px 2px rgba(212, 175, 55, 0.16)',
        'gold-glow': '0 0 25px rgba(212, 175, 55, 0.35)',
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
      },
      animation: {
        'shimmer': 'shimmer 2.5s infinite linear',
        'float': 'float 5s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.02)' },
        }
      }
    },
  },
  plugins: [],
}
