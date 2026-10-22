import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#F8EEE8',
        foreground: '#333333',
        studio: {
          cream: '#F8EEE8',
          charcoal: '#333333',
          orange: '#FF5400',
          pink: '#F9E2E1',
          pill: '#FDF8F5',
        },
        accent: {
          DEFAULT: '#FF5400',
          foreground: '#FFFFFF',
        },
      },
      fontFamily: {
        nichrome: ['Mdnichrometest', 'var(--font-sans)', 'Impact', 'sans-serif'],
        montreal: ['Neuemontreal', 'var(--font-sans)', 'Helvetica', 'Arial', 'sans-serif'],
        sans: ['Neuemontreal', 'var(--font-sans)', 'Arial', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
        display: ['Mdnichrometest', 'Impact', 'sans-serif'],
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
