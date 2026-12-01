/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        marfim: '#F8F2ED',
        nude: { DEFAULT: '#CDB3A7', claro: '#E7D9D1' },
        bordo: { DEFAULT: '#4A1128', fundo: '#3E0E22', tom: '#5C1D37' },
        terracota: '#B5714F',
        cinza: '#5E4A4F',
        tinta: '#2F1A21',
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['"Hanken Grotesk"', 'system-ui', 'sans-serif'],
      },
      borderRadius: { card: '16px' },
      maxWidth: { pagina: '1240px' },
    },
  },
  plugins: [],
};
