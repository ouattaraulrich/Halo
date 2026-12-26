/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Mona Sans Variable"', 'system-ui', 'sans-serif'] },
      colors: {
        fg: 'var(--fg)',
        soft: 'var(--fg-soft)',
        chip: 'var(--chip)',
        invert: 'var(--invert)',
        ink: '#0d1828',
      },
      fontSize: {
        display: ['var(--display)', { lineHeight: '0.92', letterSpacing: '-0.035em' }],
        title: ['clamp(min(2.5rem, 10.2vw), 6.2vw, 6.25rem)', { lineHeight: '0.98', letterSpacing: '-0.03em' }],
        heading: ['clamp(1.6rem, 2.9vw, 2.75rem)', { lineHeight: '1.12', letterSpacing: '-0.02em' }],
        lead: ['clamp(1.125rem, 1.45vw, 1.375rem)', { lineHeight: '1.5', letterSpacing: '-0.005em' }],
        small: ['0.9375rem', { lineHeight: '1.5' }],
      },
      spacing: { gutter: 'clamp(1.25rem, 4.2vw, 4.5rem)', section: 'clamp(7rem, 17vh, 12rem)' },
      transitionTimingFunction: { halo: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      screens: { wide: '1320px' },
    },
  },
};
