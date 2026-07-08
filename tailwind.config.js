/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['"Playfair Display"', 'Georgia', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        cinzel: ['Cinzel', 'Georgia', 'serif'],
      },
      colors: {
        noir: {
          900: '#0A0808',
          950: '#060505',
        },
        gold: {
          400: '#E8C560',
          500: '#D4AF37',
          600: '#B8931A',
        },
        ivory: {
          50:  '#FDFCF5',
          100: '#FAF7EB',
        },
        wine: {
          800: '#6B1128',
        },
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 4s linear infinite',
        'flow': 'flow 14s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-300% center' },
          '100%': { backgroundPosition: '300% center' },
        },
        flow: {
          '0%': { transform: 'translate(0%,0%) rotate(0deg) scale(1)' },
          '50%': { transform: 'translate(0%,-8%) rotate(0deg) scale(1.08)' },
          '100%': { transform: 'translate(0%,0%) rotate(0deg) scale(1)' },
        },
      },
    },
  },
  plugins: [],
};
