import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        coffee: {
          950: '#172A55',
          900: '#1E315F',
          800: '#222222',
          700: '#3A211C',
          500: '#766652',
          200: '#E6D7C2',
          100: '#F8F1E6'
        },
        navy: '#172A55',
        gold: '#C9961A',
        forest: '#2F6B3F',
        cream: '#F8F1E6',
        espresso: '#3A211C',
        charcoal: '#222222',
        royal: '#0746B8',
        ember: '#B92A16',
        muted: '#6F675D'
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif']
      },
      boxShadow: {
        premium: '0 30px 90px rgba(0, 0, 0, 0.35)'
      }
    }
  },
  plugins: []
};

export default config;
