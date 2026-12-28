import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/desktop/**/*.{js,ts,jsx,tsx,mdx}',
    './src/mobile/**/*.{js,ts,jsx,tsx,mdx}',
    './src/common/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        /* Semantic surface & border tokens */
        base: 'var(--bg-base)',
        surface: 'var(--bg-surface)',
        subtle: 'var(--bg-subtle)',
        background: 'var(--bg-base)',
        foreground: 'var(--text-body)',
        'border-hairline': 'var(--border-hairline)',
        'border-strong': 'var(--border-strong)',

        /* Semantic ink tokens */
        ink: {
          primary: 'var(--text-primary)',
          body: 'var(--text-body)',
          muted: 'var(--text-muted)',
        },

        /* Brand & accessible accent tokens */
        accent: {
          DEFAULT: 'var(--accent-text)',
          brand: 'var(--accent-brand)',
          text: 'var(--accent-text)',
          hover: 'var(--accent-hover)',
          foreground: '#FFFFFF',
        },

        /* Legacy studio aliases mapped to new high-contrast system */
        studio: {
          cream: '#F8EEE8',
          surface: '#FFFFFF',
          subtle: '#F0E3DA',
          obsidian: '#171717',
          charcoal: '#333333',
          muted: '#5C524B',
          orange: '#FF5400',
          'orange-text': '#C83E00',
          'orange-hover': '#A93400',
          pink: '#F0E3DA',
          pill: '#FFFFFF',
        },
      },
      borderColor: {
        hairline: 'var(--border-hairline)',
        strong: 'var(--border-strong)',
      },
      fontFamily: {
        nichrome: ['Mdnichrometest', 'var(--font-sans)', 'Impact', 'sans-serif'],
        montreal: ['Neuemontreal', 'var(--font-sans)', 'Helvetica', 'Arial', 'sans-serif'],
        sans: ['Neuemontreal', 'var(--font-sans)', 'Arial', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
        display: ['Mdnichrometest', 'Impact', 'sans-serif'],
      },
      transitionDuration: {
        DEFAULT: '180ms',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 25s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
