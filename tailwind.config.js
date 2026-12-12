export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { ink: '#123B3F', terra: '#B4502D', terraSoft: '#E8845C', sand: '#F3E8DC', paper: '#FCF9F5' },
    fontFamily: { display: ['Fraunces', 'Georgia', 'serif'], sans: ['Figtree', 'system-ui', 'sans-serif'] },
    boxShadow: { soft: '0 10px 30px -12px rgba(18,59,63,.25)' }
  } },
  plugins: []
}
