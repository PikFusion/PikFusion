/** Design tokens. Colours are sampled from the two existing PikFusion logo files. */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'Manrope Fallback', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#011638', // darkest ground, matches the rendered imagery
        navy: '#183766', // navy logo
        orchid: { DEFAULT: '#A73AAF', deep: '#86258E', light: '#E7A9EC' }, // purple logo
        mist: '#EEF1F7',
        line: '#C9D2E3',
        slate: { DEFAULT: '#3B4963', light: '#B8C5DD' }, // body text on light / on dark
      },
      fontSize: {
        display: ['clamp(2.5rem, 1.35rem + 4.9vw, 6rem)', { lineHeight: '1', letterSpacing: '-0.042em', fontWeight: '600' }],
        h1: ['clamp(2.25rem, 1.4rem + 3.5vw, 4.75rem)', { lineHeight: '1.04', letterSpacing: '-0.038em', fontWeight: '600' }],
        h2: ['clamp(1.9rem, 1.35rem + 2.3vw, 3.5rem)', { lineHeight: '1.08', letterSpacing: '-0.032em', fontWeight: '600' }],
        h3: ['clamp(1.25rem, 1.15rem + 0.45vw, 1.625rem)', { lineHeight: '1.25', letterSpacing: '-0.018em', fontWeight: '600' }],
        lead: ['clamp(1.125rem, 1.05rem + 0.4vw, 1.4rem)', { lineHeight: '1.55', letterSpacing: '-0.008em' }],
      },
      spacing: { section: 'clamp(4.5rem, 3rem + 6vw, 9rem)', gutter: 'clamp(1.25rem, 5vw, 5.5rem)' },
      maxWidth: { page: '100rem' },
      screens: { '3xl': '1800px' },
    },
  },
  plugins: [],
};
