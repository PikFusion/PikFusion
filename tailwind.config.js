/** Design tokens. Navy is sampled from the PikFusion logo; orchid is the earlier brand purple, kept as a small accent. */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'Manrope Fallback', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#0E1B33', // headings and body text
        navy: { DEFAULT: '#173567', deep: '#0F2549' }, // brand colour from the logo
        orchid: { DEFAULT: '#A73AAF', deep: '#86258E', light: '#E7A9EC' },
        mist: '#F4F6FA', // off-white section background
        line: '#DCE2EC',
        slate: { DEFAULT: '#475569', light: '#B8C4D9' }, // secondary text on light / on dark
      },
      fontSize: {
        display: ['clamp(2.4rem, 1.7rem + 2.9vw, 4.1rem)', { lineHeight: '1.06', letterSpacing: '-0.035em', fontWeight: '700' }],
        h1: ['clamp(2.1rem, 1.6rem + 2.1vw, 3.4rem)', { lineHeight: '1.1', letterSpacing: '-0.03em', fontWeight: '700' }],
        h2: ['clamp(1.75rem, 1.4rem + 1.4vw, 2.55rem)', { lineHeight: '1.15', letterSpacing: '-0.025em', fontWeight: '700' }],
        h3: ['clamp(1.125rem, 1.07rem + 0.25vw, 1.3rem)', { lineHeight: '1.35', letterSpacing: '-0.012em', fontWeight: '650' }],
        lead: ['clamp(1.075rem, 1.02rem + 0.25vw, 1.225rem)', { lineHeight: '1.65' }],
      },
      spacing: { section: 'clamp(4rem, 2.8rem + 4.6vw, 7rem)', gutter: 'clamp(1.25rem, 4vw, 3rem)', header: '4.5rem' },
      maxWidth: { page: '80rem' },
      borderRadius: { DEFAULT: '6px', md: '6px' },
      transitionTimingFunction: { out: 'cubic-bezier(0.2, 0.7, 0.2, 1)' },
    },
  },
  plugins: [],
};
