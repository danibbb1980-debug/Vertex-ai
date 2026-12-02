/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        petroleo: { DEFAULT: '#1B5468', fundo: '#123A49' },
        limao: '#8CC63F',
        oliva: '#4A7320',
        base: '#F4F8F3',
        faixa: '#E3EEDF',
        tinta: '#22302F',
        suave: '#5B6B69',
        nevoa: '#B8CFCB',
      },
      fontFamily: {
        display: ['Outfit', 'system-ui', 'sans-serif'],
        sans: ['"Hanken Grotesk"', 'system-ui', 'sans-serif'],
      },
      borderRadius: { marca: '16px' },
    },
  },
  plugins: [],
}
