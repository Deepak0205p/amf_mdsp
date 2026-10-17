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
        background: '#09090b',
        foreground: '#fafafa',
        surface: {
          DEFAULT: '#141519',
          elevated: '#1e2026',
        },
        border: {
          DEFAULT: '#24262d',
          subtle: '#1e1e22',
        },
        muted: {
          DEFAULT: '#141519',
          foreground: '#a1a1aa',
        },
        paper: {
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#71717a',
        },
        signal: {
          DEFAULT: '#fafafa',
          soft: 'rgba(250, 250, 250, 0.08)',
        },
        card: {
          DEFAULT: '#141519',
          foreground: '#fafafa',
        },
        accent: {
          DEFAULT: '#fafafa',
          foreground: '#09090b',
        },
        success: '#22c55e',
        warning: '#eab308',
        danger: '#ef4444',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Geist', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'Geist Mono', 'JetBrains Mono', 'monospace'],
      },
      keyframes: {
        'origin-shimmer': {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
      animation: {
        'origin-shimmer': 'origin-shimmer 2.5s infinite linear',
      },
    },
  },
  plugins: [],
};

export default config;
