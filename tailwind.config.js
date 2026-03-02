// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './pages/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans:  ['var(--font-sans)',  'Helvetica', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia',   'serif'],
      },
      colors: {
        brand: {
          bg:      '#F5F0E8',
          surface: '#FDFAF4',
          surface2:'#EDE8DC',
          ink:     '#1A1611',
          ink2:    '#5C5649',
          ink3:    '#8C8679',
          accent:  '#C8571B',
          accent2: '#E8A87C',
          border:  '#D4CEC2',
        },
      },
      animation: {
        slideUp: 'slideUp 0.28s cubic-bezier(0.34,1.1,0.64,1)',
        modalIn: 'modalIn 0.25s cubic-bezier(0.34,1.1,0.64,1)',
      },
      keyframes: {
        slideUp: { from: { transform: 'translateY(100%)', opacity: '0' }, to: { transform: 'translateY(0)', opacity: '1' } },
        modalIn: { from: { transform: 'scale(0.95) translateY(12px)', opacity: '0' }, to: { transform: 'scale(1) translateY(0)', opacity: '1' } },
      },
    },
  },
  plugins: [],
};
